FROM php:8.3-cli
RUN docker-php-ext-install pdo_mysql \
 && mkdir -p /var/www/html/uploads \
 && chown www-data:www-data /var/www/html/uploads \
 && printf "upload_max_filesize=5M\ndisplay_errors=Off\nopcache.enable=0\n" > /usr/local/etc/php/conf.d/local.ini
COPY php-router.php /router.php
EXPOSE 8000
CMD ["php", "-S", "0.0.0.0:8000", "-t", "/var/www/html/public", "/router.php"]
