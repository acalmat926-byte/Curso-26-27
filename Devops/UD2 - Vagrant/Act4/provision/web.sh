#!/bin/bash
set -e
export DEBIAN_FRONTEND=noninteractive

apt-get update -y
apt-get install -y apache2 php libapache2-mod-php php-mysql

# DocumentRoot apunta a la carpeta sincronizada (R18)
sed -i 's|DocumentRoot .*|DocumentRoot /var/www/app|' /etc/apache2/sites-available/000-default.conf
cat > /etc/apache2/conf-available/app.conf <<CNF
<Directory /var/www/app>
    Options -Indexes +FollowSymLinks
    AllowOverride None
    Require all granted
</Directory>
CNF
a2enconf app >/dev/null
systemctl enable apache2
systemctl restart apache2
