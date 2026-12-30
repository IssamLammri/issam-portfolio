FROM node:24-bookworm-slim AS frontend
WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci --no-fund --no-audit
COPY frontend/ ./
ARG SITE_URL
RUN SITE_URL="$SITE_URL" ASTRO_TELEMETRY_DISABLED=1 npm run build

FROM php:8.3-apache-bookworm

RUN apt-get update \
    && apt-get install -y --no-install-recommends unzip libicu-dev \
    && rm -rf /var/lib/apt/lists/* \
    && docker-php-ext-install -j4 pdo_mysql intl \
    && a2enmod rewrite headers

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY docker/apache.conf /etc/apache2/sites-available/000-default.conf

WORKDIR /var/www/html

COPY composer.json composer.lock symfony.lock ./
RUN COMPOSER_ALLOW_SUPERUSER=1 composer install \
    --no-dev --no-interaction --no-progress --no-scripts --prefer-dist

COPY bin/ bin/
COPY config/ config/
COPY src/ src/
COPY templates/ templates/
COPY migrations/ migrations/
COPY translations/ translations/
COPY --from=frontend /app/dist/ public/
COPY public/index.php public/index.php
RUN touch .env \
    && install -d -o www-data -g www-data var \
    && COMPOSER_ALLOW_SUPERUSER=1 composer dump-autoload --no-dev --no-scripts --optimize
