#!/bin/bash
set -e
export DEBIAN_FRONTEND=noninteractive
WEB_IP="192.168.56.10"

apt-get update -y
apt-get install -y mariadb-server


# Escuchar en todas las interfaces; el acceso real lo limita el usuario (R10)
cat > /etc/mysql/mariadb.conf.d/99-act4.cnf <<CNF
[mysqld]
bind-address = 0.0.0.0
CNF
systemctl enable mariadb
systemctl restart mariadb

# Usuario 'app' SOLO desde la IP de web (R10). No se crea 'app'@'localhost' ni '%'.
mysql <<SQL
CREATE DATABASE IF NOT EXISTS tienda CHARACTER SET utf8mb4;
CREATE USER IF NOT EXISTS 'app'@'${WEB_IP}' IDENTIFIED BY 'app1234';
GRANT ALL PRIVILEGES ON tienda.* TO 'app'@'${WEB_IP}';
FLUSH PRIVILEGES;
USE tienda;
CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) UNIQUE NOT NULL,
  precio DECIMAL(8,2) NOT NULL
);
INSERT IGNORE INTO productos (nombre, precio) VALUES
  ('Teclado', 24.90), ('Ratón', 12.50), ('Monitor', 139.00);
SQL
