<?php
final class Manage {
    public function __construct(private PDO $db) {}
    private function run($sql,$args=[]){
        $q=$this->db->prepare($sql);
        $q->execute($args);
        return $q;
    }
    public function save(array $data):array {
        $kind=$data['kind']??'';
        $table=match($kind){
            'places'=>'destinations','categories'=>'categories','transport'=>'transport',default=>fail(400)
        };
        $id=(int)($data['id']??0);
        $this->db->beginTransaction();
        if($id && !$this->run("SELECT id FROM $table WHERE id=? FOR UPDATE",[$id])->fetch()) fail(404);
        if(!empty($data['remove']) && $id){
            if($kind==='places') $this->run('DELETE FROM destination_categories WHERE destination_id=?',[$id]);
            $this->run("DELETE FROM $table WHERE id=?",[$id]);
        } else {
            $fields=['name','fr','ar','image'];
            if($kind!=='transport') $fields[]='slug';
            if($kind==='places') array_push($fields,'summary','summary_ar','summary_fr','lat','lon');
            if($kind==='categories') $fields[]='priority';
            if($kind==='transport') array_push($fields,'destination_id','departure','arrival','seats','price','phone','whatsapp');
            $values=[];
            foreach($fields as $field){
                $v=trim((string)($data[$field]??''));
                if($v==='' && !in_array($field,['phone','whatsapp'])) fail(422);
                $values[$field]=$v;
            }
            $values['published']=(int)!empty($data['published']);
            if(isset($values['slug']) && !preg_match('/^[a-z0-9]+(-[a-z0-9]+)*$/D',$values['slug'])) fail(422);
            $validImage=fn($v)=>preg_match('~^(?:[a-zA-Z0-9_-]+|/uploads/[a-f0-9]{32}\.(?:jpg|png|webp))$~D',$v);
            if(!$validImage($values['image'])) fail(422);
            if($kind==='places'){
                foreach(['lat'=>90,'lon'=>180] as $k=>$max)
                    if(!is_numeric($values[$k]) || abs((float)$values[$k])>$max) fail(422);
                $gallery=$data['gallery']??[];
                if(!is_array($gallery)||count($gallery)>15) fail(422);
                foreach($gallery as $v) if(!$validImage($v)) fail(422);
                $values['gallery']=json_encode(array_values($gallery));
                $tags=array_unique(array_map('intval',$data['tags']??[]));
                if(!$tags && $values['published']) fail(422);
            }
            if($kind==='transport'){
                if(!ctype_digit($values['seats']) || $values['seats']<1 || !is_numeric($values['price']) || $values['price']<0) fail(422);
                $values['demo']=(int)!empty($data['demo']);
                foreach(['phone','whatsapp'] as $key)
                    if((!$values['demo'] || $values[$key]) && !preg_match('/^\+[1-9]\d{7,14}$/D',$values[$key])) fail(422);
            }
            $set=implode(',',array_map(fn($k)=>"$k=?",array_keys($values)));
            if($id) $this->run("UPDATE $table SET $set WHERE id=?",[...array_values($values),$id]);
            else {
                $this->run("INSERT INTO $table SET $set",array_values($values));
                $id=(int)$this->db->lastInsertId();
            }
            if($kind==='places'){
                $this->run('DELETE FROM destination_categories WHERE destination_id=?',[$id]);
                foreach($tags as $tag) $this->run('INSERT INTO destination_categories VALUES (?,?)',[$id,$tag]);
            }
        }
        $this->db->commit();
        return ['id'=>$id];
    }
    static function upload():array{
        $f=$_FILES['file']??null;
        if(!$f||$f['error']||$f['size']>5242880) fail(422);
        $ext=match(@getimagesize($f['tmp_name'])[2]){
            IMAGETYPE_JPEG=>'jpg',IMAGETYPE_PNG=>'png',IMAGETYPE_WEBP=>'webp',default=>fail(422)
        };
        if(!@getimagesize($f['tmp_name'])) fail(422);
        $path='/uploads/'.bin2hex(random_bytes(16)).'.'.$ext;
        if(!move_uploaded_file($f['tmp_name'],dirname(__DIR__).$path)) fail(500);
        return ['path'=>$path];
    }
}
