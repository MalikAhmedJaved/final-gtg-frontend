# Laravel + React Frontend Deployment Guide for Shared Hosting

## Overview
This guide will help you deploy your Laravel + React frontend application to shared hosting. Your application uses Laravel with Inertia.js and React, built with Vite.

## Prerequisites
- Shared hosting account with PHP 8.1+ support
- Access to cPanel or similar hosting control panel
- FTP/SFTP access to your hosting account
- Database access (MySQL/MariaDB)

## Step 1: Prepare Your Application for Production

### 1.1 Environment Configuration
Create a `.env` file for production:

```bash
APP_NAME="GTG Frontend"
APP_ENV=production
APP_KEY=base64:YOUR_APP_KEY_HERE
APP_DEBUG=false
APP_URL=https://yourdomain.com

LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

MEMCACHED_HOST=127.0.0.1

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=mailpit
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="hello@example.com"
MAIL_FROM_NAME="${APP_NAME}"

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=
AWS_USE_PATH_STYLE_ENDPOINT=false

PUSHER_APP_ID=
PUSHER_APP_KEY=
PUSHER_APP_SECRET=
PUSHER_HOST=
PUSHER_PORT=443
PUSHER_SCHEME=https
PUSHER_APP_CLUSTER=mt1

VITE_PUSHER_APP_KEY="${PUSHER_APP_KEY}"
VITE_PUSHER_HOST="${PUSHER_HOST}"
VITE_PUSHER_PORT="${PUSHER_PORT}"
VITE_PUSHER_SCHEME="${PUSHER_SCHEME}"
VITE_PUSHER_APP_CLUSTER="${PUSHER_APP_CLUSTER}"
```

### 1.2 Generate Application Key
Run this command locally to generate your app key:
```bash
php artisan key:generate
```

## Step 2: Files to Upload

### 2.1 Required Files and Directories
Upload these files/directories to your hosting's `public_html` folder:

**Core Laravel Files:**
- `app/` (entire directory)
- `bootstrap/` (entire directory)
- `config/` (entire directory)
- `database/` (entire directory)
- `resources/` (entire directory)
- `routes/` (entire directory)
- `storage/` (entire directory)
- `vendor/` (entire directory)
- `artisan`
- `composer.json`
- `composer.lock`

**Public Files:**
- `public/` (entire directory) - This contains your built assets

**Configuration Files:**
- `.env` (your production environment file)
- `.htaccess` (if you have one)

### 2.2 Files to EXCLUDE
Do NOT upload these files/directories:
- `node_modules/`
- `tests/`
- `.git/`
- `.env.example`
- `package.json`
- `package-lock.json`
- `vite.config.js`
- `tailwind.config.js`
- `postcss.config.js`
- `jsconfig.json`
- `phpunit.xml`
- `README.md`

## Step 3: Server Configuration

### 3.1 Document Root Setup
Most shared hosting providers expect your Laravel application to be in the `public_html` directory. However, for security, you should:

1. **Option A (Recommended):** Move Laravel files outside public_html
   - Upload Laravel files to a directory like `/home/username/laravel-app/`
   - Upload only the `public/` folder contents to `public_html/`
   - Update `public_html/index.php` to point to the correct Laravel installation

2. **Option B (Simple):** Keep everything in public_html
   - Upload all files directly to `public_html/`

### 3.2 Update index.php (if using Option A)
If you moved Laravel outside public_html, update `public_html/index.php`:

```php
<?php

use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

if (file_exists($maintenance = __DIR__.'/../laravel-app/storage/framework/maintenance.php')) {
    require $maintenance;
}

require __DIR__.'/../laravel-app/vendor/autoload.php';

$app = require_once __DIR__.'/../laravel-app/bootstrap/app.php';

$kernel = $app->make(Kernel::class);

$response = $kernel->handle(
    $request = Request::capture()
)->send();

$kernel->terminate($request, $response);
```

### 3.3 .htaccess Configuration
Create or update `.htaccess` in your `public_html` directory:

```apache
<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On

    # Handle Authorization Header
    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

    # Redirect Trailing Slashes If Not A Folder...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]

    # Send Requests To Front Controller...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>
```

## Step 4: Database Setup

### 4.1 Create Database
1. Log into your hosting control panel
2. Create a new MySQL database
3. Create a database user and assign it to the database
4. Note down the database credentials

### 4.2 Update .env File
Update your `.env` file with the correct database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=your_actual_database_name
DB_USERNAME=your_actual_database_user
DB_PASSWORD=your_actual_database_password
```

### 4.3 Run Migrations
If you have database migrations, you'll need to run them. Contact your hosting provider about running Laravel Artisan commands, or use a tool like Laravel Forge if available.

## Step 5: File Permissions

Set the correct permissions on your server:

```bash
# Set storage directory permissions
chmod -R 775 storage/
chmod -R 775 bootstrap/cache/

# Set ownership (adjust username as needed)
chown -R username:username storage/
chown -R username:username bootstrap/cache/
```

## Step 6: SSL Certificate

1. Enable SSL certificate through your hosting provider
2. Update your `.env` file:
   ```env
   APP_URL=https://yourdomain.com
   ```

## Step 7: Testing Your Deployment

### 7.1 Basic Functionality Test
1. Visit your domain in a browser
2. Check if the React frontend loads correctly
3. Test navigation between pages
4. Verify that assets (CSS, JS, images) are loading

### 7.2 Common Issues and Solutions

**Issue: 500 Internal Server Error**
- Check file permissions on `storage/` and `bootstrap/cache/`
- Verify `.env` file is uploaded and configured correctly
- Check server error logs

**Issue: Assets not loading**
- Verify `public/build/` directory is uploaded
- Check that `manifest.json` exists in `public/build/`
- Ensure web server can serve static files

**Issue: Database connection errors**
- Verify database credentials in `.env`
- Check if database server is accessible
- Ensure database user has proper permissions

**Issue: Page not found errors**
- Check `.htaccess` file is uploaded
- Verify mod_rewrite is enabled on server
- Ensure `index.php` is in the correct location

## Step 8: Performance Optimization

### 8.1 Enable Caching
Add to your `.env` file:
```env
CACHE_DRIVER=file
SESSION_DRIVER=file
```

### 8.2 Optimize Composer Autoloader
Run this command locally and upload the updated `vendor/` directory:
```bash
composer install --optimize-autoloader --no-dev
```

## Step 9: Security Considerations

### 9.1 Hide Sensitive Files
Ensure these files are not accessible via web:
- `.env`
- `composer.json`
- `composer.lock`
- `artisan`

### 9.2 Update .htaccess for Security
Add these lines to your `.htaccess`:

```apache
# Deny access to sensitive files
<Files ".env">
    Order allow,deny
    Deny from all
</Files>

<Files "composer.json">
    Order allow,deny
    Deny from all
</Files>

<Files "artisan">
    Order allow,deny
    Deny from all
</Files>
```

## Step 10: Monitoring and Maintenance

### 10.1 Log Monitoring
Check these log files regularly:
- `storage/logs/laravel.log`
- Server error logs (via hosting control panel)

### 10.2 Regular Updates
- Keep Laravel and dependencies updated
- Monitor for security updates
- Backup your database regularly

## Troubleshooting

### Common Commands for Shared Hosting
If you have SSH access, you can run:
```bash
# Clear application cache
php artisan cache:clear

# Clear configuration cache
php artisan config:clear

# Clear route cache
php artisan route:clear

# Clear view cache
php artisan view:clear
```

### Contact Your Hosting Provider
If you encounter issues:
1. Check hosting provider's Laravel documentation
2. Contact support for PHP version requirements
3. Ask about running Artisan commands
4. Verify mod_rewrite is enabled

## Final Checklist

- [ ] All Laravel files uploaded
- [ ] `public/build/` directory with assets uploaded
- [ ] `.env` file configured with production settings
- [ ] Database created and configured
- [ ] File permissions set correctly
- [ ] `.htaccess` file in place
- [ ] SSL certificate enabled
- [ ] Application accessible via domain
- [ ] All pages loading correctly
- [ ] Assets (CSS, JS, images) loading
- [ ] Forms and functionality working

## Support

If you need help with deployment:
1. Check Laravel documentation: https://laravel.com/docs
2. Check your hosting provider's Laravel support documentation
3. Review server error logs for specific error messages
4. Test with a simple Laravel installation first

---

**Note:** This guide assumes standard shared hosting setup. Some hosting providers may have specific requirements or limitations. Always check with your hosting provider for Laravel-specific deployment instructions.
