SET NAMES utf8mb4;
ALTER TABLE destinations ADD slug VARCHAR(120) UNIQUE, ADD ar VARCHAR(100), ADD fr VARCHAR(100),
 ADD summary_ar TEXT, ADD summary_fr TEXT, ADD lat DOUBLE, ADD lon DOUBLE, ADD gallery JSON;
ALTER TABLE categories ADD slug VARCHAR(120) UNIQUE, ADD ar VARCHAR(100), ADD fr VARCHAR(100),
 ADD image VARCHAR(120), ADD published BOOLEAN DEFAULT TRUE, ADD priority INT DEFAULT 10;
UPDATE categories SET slug=LOWER(name),priority=id;
UPDATE categories SET ar='الشواطئ',fr='Plages',image='Imsouane0' WHERE slug='beaches';
UPDATE categories SET ar='الجبال',fr='Montagnes',image='Tafraout2' WHERE slug='mountains';
UPDATE categories SET ar='الطبيعة',fr='Nature',image='paradise' WHERE slug='nature';
UPDATE categories SET ar='التراث',fr='Patrimoine',image='Agadir1' WHERE slug='heritage';
UPDATE categories SET ar='المدن',fr='Villes',image='Agadir2' WHERE slug='cities';
UPDATE categories SET ar='القرى',fr='Villages',image='Taghazout2' WHERE slug='villages';
UPDATE categories SET ar='الكثبان',fr='Dunes',image='dune',name='Dunes' WHERE slug='desert';
UPDATE destinations SET slug=LOWER(name),fr=name WHERE id<=6;
UPDATE destinations SET lat=30.545,lon=-9.708,ar='تغازوت',gallery=JSON_ARRAY('Taghazout4','Taghazout2'),summary_ar='تجول بين قوارب الصيد وأزقة القرية، وشاهد راكبي الأمواج على الساحل الأطلسي.',summary_fr='Longez les barques de pêche et les spots de surf de ce village atlantique.' WHERE slug='taghazout';
UPDATE destinations SET lat=30.42,lon=-9.60,ar='أكادير',gallery=JSON_ARRAY('Agadir1','Agadir2'),summary_ar='تمشّ على كورنيش الخليج ثم اصعد إلى أكادير أوفلا لمشاهدة الساحل.',summary_fr='Promenez-vous en bord de mer puis montez à Agadir Oufella pour admirer la baie.' WHERE slug='agadir';
UPDATE destinations SET lat=30.47,lon=-8.88,ar='تارودانت',summary_ar='اكتشف الأسوار الطينية والأسواق المظللة في قلب سهل سوس.',summary_fr='Explorez les remparts ocre et les souks ombragés de la vallée du Souss.' WHERE slug='taroudant';
UPDATE destinations SET lat=29.72,lon=-8.97,ar= 'تافراوت',summary_ar='استكشف واحات النخيل وصخور الغرانيت الوردي في الأطلس الصغير.',summary_fr='Découvrez les palmeraies et les rochers de granit rose de l’Anti-Atlas.' WHERE slug='tafraout';
UPDATE destinations SET lat=30.84,lon=-9.82,ar='إمسوان',summary_ar='شاهد أمواج الخليج الطويلة من ميناء الصيد.',summary_fr='Observez les longues vagues de la baie depuis le port de pêche.' WHERE slug='imsouane';
UPDATE destinations SET lat=29.70,lon=-9.73,ar='تيزنيت',summary_ar='اعبر الأسوار القديمة لاكتشاف ورشات الفضة والساحات الهادئة.',summary_fr='Franchissez les remparts pour explorer les ateliers d’argent et les placettes.' WHERE slug='tiznit';
CREATE TABLE transport (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 destination_id INT UNSIGNED NOT NULL,
 name VARCHAR(100),fr VARCHAR(100),ar VARCHAR(100),image VARCHAR(120),
 departure VARCHAR(120),arrival VARCHAR(120),seats INT,price DECIMAL(9,2),phone VARCHAR(20),whatsapp VARCHAR(20),
 published BOOLEAN DEFAULT FALSE, demo BOOLEAN DEFAULT FALSE,
 FOREIGN KEY(destination_id) REFERENCES destinations(id)
) CHARACTER SET utf8mb4;
INSERT INTO transport(destination_id,name,fr,ar,image,departure,arrival,seats,price,published,demo)
SELECT id,'Airport shuttle','Navette aéroport','حافلة المطار','van','AGA',name,12,120,1,1 FROM destinations WHERE slug IN ('taghazout','agadir');
