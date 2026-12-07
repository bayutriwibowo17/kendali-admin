# Kendali Admin — Developer Instructions

This repository is a Laravel application running on PHP 8.5 with Pest for testing, Tailwind CSS v4 via Vite for frontend assets, and Laravel Boost MCP.

## Key Developer Commands

- **Run Dev Server / Assets**: `composer run dev` or `npm run dev` (with `npm run build` for production/manifest updates).
- **Run Tests**: `php artisan test` or `vendor/bin/pest` (pass a specific file or `--filter=testName` for focused testing).
- **Format Code**: `vendor/bin/pint --format agent` (run automatically on dirty PHP files before finishing changes).
- **Database / Setup**: `composer run setup` (installs dependencies, runs migrations, and builds assets).

## Architecture & Code Conventions

- **PHP 8.5+**: Use constructor property promotion, explicit return type hints, and curly braces for all control structures.
- **Testing**: Use Pest (`php artisan make:test --pest`) with model factories.
- **Frontend**: Tailwind v4 with Vite (`vite.config.js`). Always build assets if frontend changes do not appear or if manifest errors occur.
- **Laravel Best Practices**: Use Artisan commands (`php artisan make:...`) with `--no-interaction` and follow standard Laravel patterns (Form Requests, Eloquent API Resources, named routes).
