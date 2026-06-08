CREATE TABLE IF NOT EXISTS animals (
  id BIGSERIAL PRIMARY KEY,
  owner_id BIGINT NOT NULL,
  name VARCHAR(255) NOT NULL,
  species VARCHAR(100),
  breed VARCHAR(100),
  birth_date DATE,
  microchip VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP,
  CONSTRAINT fk_owner FOREIGN KEY(owner_id) REFERENCES clients(id) ON DELETE CASCADE
);
