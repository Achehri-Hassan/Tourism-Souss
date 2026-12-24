FROM php:8.3-fpm
RUN docker-php-ext-install pdo_mysql \
 && mkdir -p /var/www/html/uploads \
 && chown www-data:www-data /var/www/html/uploads \
 && printf "upload_max_filesize=5M\ndisplay_errors=Off\n" > /usr/local/etc/php/conf.d/local.ini
