SET NAMES utf8mb4;
CREATE TABLE destinations (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 image VARCHAR(120) NOT NULL,
 summary TEXT NOT NULL,
 published BOOLEAN DEFAULT FALSE
) CHARACTER SET utf8mb4;
CREATE TABLE categories (id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, name VARCHAR(80) UNIQUE NOT NULL);
CREATE TABLE destination_categories (
 destination_id INT UNSIGNED NOT NULL,
 category_id INT UNSIGNED NOT NULL,
 PRIMARY KEY(destination_id, category_id),
 FOREIGN KEY(destination_id) REFERENCES destinations(id),
 FOREIGN KEY(category_id) REFERENCES categories(id)
);
INSERT INTO destinations(name,image,summary,published) VALUES
('Taghazout','Taghazout0','Follow the waterfront past fishing boats and surf breaks in this Atlantic village.',1),
('Agadir','Agadir0','Walk the long bay promenade, then head up to Agadir Oufella for a view of the coast.',1),
('Taroudant','Taroudant0','Explore the ochre ramparts and shaded souks of the Souss Valley.',1),
('Tafraout','Tafraout2','Discover palm groves and pink granite formations in the Anti-Atlas.',1),
('Imsouane','Imsouane0','Watch the waves roll into the bay from the fishing harbour.',1),
('Tiznit','Tiznit0','Step inside the old walls to discover silver workshops and quiet squares.',1);
INSERT INTO categories(name) VALUES ('Beaches'),('Mountains'),('Nature'),('Heritage'),('Cities'),('Villages'),('Desert');
INSERT INTO destination_categories VALUES (1,1),(1,6),(2,1),(2,5),(3,4),(3,5),(4,2),(4,3),(5,1),(5,6),(6,4),(6,5);
