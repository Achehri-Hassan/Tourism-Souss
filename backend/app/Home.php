<?php
final class Home {
    public function __construct(private PDO $db) {}
    function catalog(bool $admin): array {
        $only = $admin ? '' : ' WHERE published=1';
        $categories = $this->db->query("SELECT * FROM categories $only ORDER BY priority,id")->fetchAll();
        $places = $this->db->query("SELECT * FROM destinations $only ORDER BY id")->fetchAll();
        $links = [];
        foreach ($this->db->query('SELECT * FROM destination_categories') as $row)
            $links[$row['destination_id']][] = $row['category_id'];
        foreach ($places as &$p) {
            $p['tags'] = array_values(array_intersect($links[$p['id']]??[], array_column($categories,'id')));
            $p['gallery'] = json_decode($p['gallery']??'[]',true);
        }
        $transport = $this->db->query("SELECT * FROM transport $only ORDER BY id")->fetchAll();
        if (!$admin) $transport = array_values(array_filter($transport,fn($t)=>in_array($t['destination_id'],array_column($places,'id'))));
        return compact('categories','places','transport');
    }
}
