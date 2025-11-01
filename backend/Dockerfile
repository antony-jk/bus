FROM php:8.3-cli

WORKDIR /var/www/html

# Install PHP extensions and MySQL client
RUN apt-get update && apt-get install -y \
    libzip-dev \
    unzip \
    git \
    curl \
    zip \
    default-mysql-client \
    && docker-php-ext-install pdo pdo_mysql

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Copy app code
COPY . /var/www/html

# Install PHP dependencies
RUN composer install --no-interaction --prefer-dist || true

EXPOSE 8000

# Run Laravel dev server
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]

