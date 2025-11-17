-- Add sold tracking fields to vehicles table
ALTER TABLE vehicles
ADD COLUMN IF NOT EXISTS sold_date TIMESTAMP,
ADD COLUMN IF NOT EXISTS sold_price DECIMAL(12, 2);

-- Add index for faster queries on sold_date
CREATE INDEX IF NOT EXISTS idx_vehicles_sold_date ON vehicles(sold_date);

-- Update existing sold vehicles to have a sold_date (set to updated_at if available)
UPDATE vehicles
SET sold_date = updated_at
WHERE status = 'vendido' AND sold_date IS NULL;
