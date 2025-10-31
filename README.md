
# Bus Management Project (Scaffold)

This is a scaffolded Bus Management System (Laravel API + React frontend) with Docker Compose.
It includes CSV seed data converted from your uploaded BUS.xlsx file.

## Quick start
1. Extract the zip.
2. From project root run:
   ```bash
   docker-compose up --build
   ```
3. Visit frontend: http://localhost:3000
   API: http://localhost:8000/api/buses
   pgAdmin: http://localhost:5050 (admin@local.com / admin)

## Notes
- Laravel dependencies will try to install inside the container. You may need to run `composer install` inside the backend container.
- To run migrations & seeders:
  ```bash
  docker exec -it laravel-app bash
  php artisan migrate
  php artisan db:seed
  ```
