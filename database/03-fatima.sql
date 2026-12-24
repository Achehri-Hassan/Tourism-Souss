SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS providers (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(120) NOT NULL,
 commission_rate DECIMAL(5,2) NOT NULL DEFAULT 0,
 CHECK (commission_rate BETWEEN 0 AND 100)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS hotels (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 destination_id INT UNSIGNED NOT NULL,
 provider_id INT UNSIGNED NOT NULL,
 name VARCHAR(120) NOT NULL,
 description TEXT NOT NULL,
 category VARCHAR(40) NOT NULL,
 stars TINYINT UNSIGNED NOT NULL DEFAULT 0,
 address VARCHAR(250) NOT NULL,
 price_per_night DECIMAL(9,2) NOT NULL,
 phone VARCHAR(20) NOT NULL,
 whatsapp VARCHAR(20) NOT NULL,
 email VARCHAR(254) NOT NULL DEFAULT '',
 latitude DECIMAL(9,6) NULL,
 longitude DECIMAL(9,6) NULL,
 check_in_time TIME NOT NULL,
 check_out_time TIME NOT NULL,
 cancellation_policy TEXT NOT NULL,
 gallery JSON NOT NULL,
 published BOOLEAN NOT NULL DEFAULT FALSE,
 archived_at DATETIME NULL,
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX (destination_id, published, archived_at),
 FOREIGN KEY (destination_id) REFERENCES destinations(id),
 FOREIGN KEY (provider_id) REFERENCES providers(id),
 CHECK (price_per_night > 0 AND stars <= 5)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS rooms (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 hotel_id INT UNSIGNED NOT NULL,
 name VARCHAR(120) NOT NULL,
 type VARCHAR(80) NOT NULL,
 description TEXT NOT NULL,
 price_per_night DECIMAL(9,2) NOT NULL,
 capacity SMALLINT UNSIGNED NOT NULL,
 quantity SMALLINT UNSIGNED NOT NULL,
 availability_status ENUM('available','maintenance','unavailable') NOT NULL,
 gallery JSON NOT NULL,
 archived_at DATETIME NULL,
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 FOREIGN KEY (hotel_id) REFERENCES hotels(id),
 CHECK (price_per_night > 0 AND capacity > 0 AND quantity > 0)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS amenities (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(120) NOT NULL,
 description TEXT NOT NULL,
 category VARCHAR(80) NOT NULL,
 icon VARCHAR(40) NOT NULL,
 image VARCHAR(120) NULL,
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS hotel_amenity (
 hotel_id INT UNSIGNED NOT NULL,
 amenity_id INT UNSIGNED NOT NULL,
 PRIMARY KEY (hotel_id, amenity_id),
 FOREIGN KEY (hotel_id) REFERENCES hotels(id),
 FOREIGN KEY (amenity_id) REFERENCES amenities(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS room_amenity (
 room_id INT UNSIGNED NOT NULL,
 amenity_id INT UNSIGNED NOT NULL,
 PRIMARY KEY (room_id, amenity_id),
 FOREIGN KEY (room_id) REFERENCES rooms(id),
 FOREIGN KEY (amenity_id) REFERENCES amenities(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookings (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 booking_reference VARCHAR(40) NOT NULL UNIQUE,
 hotel_id INT UNSIGNED NOT NULL,
 room_id INT UNSIGNED NOT NULL,
 provider_id INT UNSIGNED NOT NULL,
 destination_id INT UNSIGNED NOT NULL,
 hotel_name VARCHAR(120) NOT NULL,
 room_name VARCHAR(120) NOT NULL,
 check_in_date DATE NOT NULL,
 check_out_date DATE NOT NULL,
 number_of_guests SMALLINT UNSIGNED NOT NULL,
 customer_name VARCHAR(120) NOT NULL,
 customer_phone VARCHAR(20) NOT NULL,
 special_requests TEXT NOT NULL,
 number_of_nights SMALLINT UNSIGNED NOT NULL,
 price_per_night DECIMAL(9,2) NOT NULL,
 total_price DECIMAL(14,2) NOT NULL,
 status ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX (room_id, status, check_in_date, check_out_date),
 INDEX (status, check_in_date),
 FOREIGN KEY (hotel_id) REFERENCES hotels(id),
 FOREIGN KEY (room_id) REFERENCES rooms(id),
 FOREIGN KEY (provider_id) REFERENCES providers(id),
 FOREIGN KEY (destination_id) REFERENCES destinations(id),
 CHECK (check_out_date > check_in_date AND number_of_guests > 0 AND number_of_nights > 0)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS commissions (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 booking_id INT UNSIGNED NOT NULL UNIQUE,
 provider_id INT UNSIGNED NOT NULL,
 booking_amount DECIMAL(14,2) NOT NULL,
 commission_rate DECIMAL(5,2) NOT NULL,
 commission_amount DECIMAL(14,2) NOT NULL,
 provider_amount DECIMAL(14,2) NOT NULL,
 payment_status ENUM('unpaid','paid') NOT NULL DEFAULT 'unpaid',
 paid_at DATETIME NULL,
 created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 INDEX (payment_status, paid_at),
 FOREIGN KEY (booking_id) REFERENCES bookings(id),
 FOREIGN KEY (provider_id) REFERENCES providers(id)
) CHARACTER SET utf8mb4;
