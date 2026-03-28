-- Block-Box Database Setup
-- Run this file in MySQL to create the database and tables

CREATE DATABASE IF NOT EXISTS blockbox;
USE blockbox;

CREATE TABLE IF NOT EXISTS users (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    username        VARCHAR(50)  NOT NULL UNIQUE,
    email           VARCHAR(120) NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    wallet_address  VARCHAR(42)  DEFAULT NULL,
    avatar_url      VARCHAR(255) DEFAULT NULL,
    is_verified     TINYINT(1)   DEFAULT 0,
    verification_code VARCHAR(6) DEFAULT NULL,
    auth_token      VARCHAR(64)  DEFAULT NULL,
    created_at      DATETIME     DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
