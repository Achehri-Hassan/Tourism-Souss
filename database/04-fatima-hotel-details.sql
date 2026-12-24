SET NAMES utf8mb4;

-- Extends 03-fatima.sql, including databases where that migration already ran.
DROP PROCEDURE IF EXISTS migrate_fatima_hotel_details;
DELIMITER //
CREATE PROCEDURE migrate_fatima_hotel_details()
BEGIN
 IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='hotels' AND column_name='cover_image') THEN
  ALTER TABLE hotels
   ADD name_fr VARCHAR(120) NOT NULL DEFAULT '',
   ADD name_ar VARCHAR(120) NOT NULL DEFAULT '',
   ADD description_fr TEXT NULL,
   ADD description_ar TEXT NULL,
   ADD cancellation_policy_fr TEXT NULL,
   ADD cancellation_policy_ar TEXT NULL,
   ADD cover_image VARCHAR(120) NULL,
   ADD commission_rate DECIMAL(5,2) NULL,
   ADD CONSTRAINT hotels_commission_rate CHECK (commission_rate BETWEEN 0 AND 100);
 END IF;
 IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='rooms' AND column_name='description_fr') THEN
  ALTER TABLE rooms
   ADD description_fr TEXT NULL,
   ADD description_ar TEXT NULL,
   ADD INDEX rooms_starting_price (hotel_id,availability_status,archived_at,price_per_night);
 END IF;
 IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='amenities' AND column_name='default_code') THEN
  ALTER TABLE amenities
   ADD name_fr VARCHAR(120) NOT NULL DEFAULT '',
   ADD name_ar VARCHAR(120) NOT NULL DEFAULT '',
   ADD description_fr TEXT NULL,
   ADD description_ar TEXT NULL,
   ADD default_code VARCHAR(40) NULL UNIQUE;
  INSERT INTO amenities (default_code,name,name_fr,name_ar,description,category,icon) VALUES
   ('wifi','Free Wi-Fi','Wi-Fi gratuit','واي فاي مجاني','','','wifi'),
   ('parking','Parking','Parking','موقف السيارات','','','car'),
   ('pool','Swimming Pool','Piscine','مسبح','','','waves'),
   ('breakfast','Breakfast','Petit-déjeuner','فطور','','','coffee'),
   ('restaurant','Restaurant','Restaurant','مطعم','','','utensils'),
   ('air-conditioning','Air Conditioning','Climatisation','تكييف الهواء','','','air-vent'),
   ('airport-transfer','Airport Transfer','Navette aéroport','نقل من وإلى المطار','','','plane'),
   ('ocean-view','Ocean View','Vue sur l’océan','إطلالة على المحيط','','','sunset'),
   ('bathroom','Private Bathroom','Salle de bain privée','حمام خاص','','','bath'),
   ('spa','Spa','Spa','منتجع صحي','','','bath'),
   ('gym','Gym','Salle de sport','قاعة الرياضة','','','dumbbell'),
   ('family-rooms','Family Rooms','Chambres familiales','غرف عائلية','','','users');
 END IF;
 IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema=DATABASE() AND table_name='bookings' AND column_name='customer_email') THEN
  ALTER TABLE bookings
   ADD customer_email VARCHAR(254) NOT NULL DEFAULT '',
   ADD commission_rate DECIMAL(5,2) NULL,
   ADD CONSTRAINT bookings_commission_rate CHECK (commission_rate BETWEEN 0 AND 100);
 END IF;
 UPDATE bookings b JOIN hotels h ON h.id=b.hotel_id JOIN providers p ON p.id=b.provider_id
 LEFT JOIN commissions c ON c.booking_id=b.id
 SET b.commission_rate=COALESCE(c.commission_rate,h.commission_rate,p.commission_rate)
 WHERE b.commission_rate IS NULL;
END//
DELIMITER ;
CALL migrate_fatima_hotel_details();
DROP PROCEDURE migrate_fatima_hotel_details;
