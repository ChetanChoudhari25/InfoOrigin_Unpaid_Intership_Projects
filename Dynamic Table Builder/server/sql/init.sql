CREATE DATABASE IF NOT EXISTS dynamic_builder CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE dynamic_builder;

-- registry of dynamic tables
CREATE TABLE IF NOT EXISTS system_tables (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  table_name VARCHAR(64) NOT NULL UNIQUE,
  schema_json JSON NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
