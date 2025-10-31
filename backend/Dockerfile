
FROM php:8.3-cli
WORKDIR /var/www/html

RUN apt-get update && apt-get install -y libpq-dev unzip git curl zip  && docker-php-ext-install pdo pdo_pgsql

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY . /var/www/html
RUN composer install --no-interaction --prefer-dist || true

EXPOSE 8000
CMD php artisan serve --host=0.0.0.0 --port=8000
