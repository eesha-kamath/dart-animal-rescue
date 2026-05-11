-- Safe and simple data initialization for D.A.R.T

-- Clear all data safely
SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE donations;
TRUNCATE TABLE rescues;
TRUNCATE TABLE animals;

SET FOREIGN_KEY_CHECKS = 1;

-- Insert Animals first
-- https://imgbb.com/ (images)
INSERT INTO animals (name, species, gender, age, description, status, donation_target, donation_raised, image_url) 
VALUES 
('Rani', 'Dog', 'Female', 3, 'Found with severe maggot wound near Paud Road, Kothrud.', 'In Treatment', 8000.0, 4500.0, 'https://i.ibb.co/kgSbJxvw/rani.png'),

('Moti', 'Dog', 'Male', 2, 'Hit by vehicle near Kothrud Bus Depot. Leg fracture. Recovering well.', 'In Treatment', 12000.0, 9200.0, 'https://i.ibb.co/tp1Mq0Wy/moti.png'),

('Chiku', 'Dog', 'Male', 1, 'Abandoned puppy, very weak but improving fast.', 'Recovered', 4000.0, 4000.0, 'https://i.ibb.co/5h3k4Dnr/chiku.png');


-- Insert Rescues (after animals)
INSERT INTO rescues (location, description, reporter_name, reporter_contact, status) 
VALUES 
('Paud Road, Kothrud', 'Dog with big wound, not able to walk', 'Amit Sharma', '9876543210', 'Pending'),
('Near Kothrud Bus Stand', 'Puppy hit by bike, bleeding', 'Priya Patil', '9123456789', 'In Progress');

-- Insert Donations (after animals)
INSERT INTO donations (amount, donor_name, animal_id) 
VALUES 
(500.0, 'Rahul', 1),
(1000.0, 'Sneha', 1),
(1500.0, 'Anonymous', 2);