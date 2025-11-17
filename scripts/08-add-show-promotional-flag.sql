-- Allow explicitly hiding the promotional price from the showroom
ALTER TABLE vehicles ADD COLUMN IF NOT EXISTS show_promotional_price BOOLEAN NOT NULL DEFAULT TRUE;
