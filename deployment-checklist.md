# Deployment Checklist for GTG Frontend

## Pre-Deployment Checklist

### ✅ Build Process
- [x] Frontend assets built successfully with `npm run build`
- [x] `public/build/` directory contains all assets
- [x] `manifest.json` file exists in `public/build/`

### 📁 Files to Upload
- [ ] Upload `app/` directory
- [ ] Upload `bootstrap/` directory  
- [ ] Upload `config/` directory
- [ ] Upload `database/` directory
- [ ] Upload `resources/` directory
- [ ] Upload `routes/` directory
- [ ] Upload `storage/` directory
- [ ] Upload `vendor/` directory
- [ ] Upload `public/` directory (entire contents)
- [ ] Upload `artisan` file
- [ ] Upload `composer.json`
- [ ] Upload `composer.lock`

### 🔧 Configuration
- [ ] Create production `.env` file using `env.production.template`
- [ ] Set `APP_ENV=production`
- [ ] Set `APP_DEBUG=false`
- [ ] Set `APP_URL=https://yourdomain.com`
- [ ] Generate and set `APP_KEY`
- [ ] Configure database credentials
- [ ] Set `LOG_LEVEL=error`

### 🗄️ Database Setup
- [ ] Create MySQL database on hosting
- [ ] Create database user
- [ ] Grant permissions to database user
- [ ] Update `.env` with database credentials
- [ ] Run migrations (if any)

### 🔒 Security & Permissions
- [ ] Set file permissions: `chmod -R 775 storage/`
- [ ] Set file permissions: `chmod -R 775 bootstrap/cache/`
- [ ] Upload `.htaccess.production` as `.htaccess`
- [ ] Verify sensitive files are protected

### 🌐 Server Configuration
- [ ] Ensure mod_rewrite is enabled
- [ ] Configure document root correctly
- [ ] Set up SSL certificate
- [ ] Update `APP_URL` to use HTTPS

### 🧪 Testing
- [ ] Test homepage loads correctly
- [ ] Test all navigation links
- [ ] Verify CSS styles are applied
- [ ] Verify JavaScript functionality
- [ ] Test image loading
- [ ] Test video playback
- [ ] Check browser console for errors
- [ ] Test on mobile devices

### 📊 Performance
- [ ] Verify assets are loading from CDN/cache
- [ ] Check page load speeds
- [ ] Test with slow network connection
- [ ] Verify compression is working

### 🔍 Final Verification
- [ ] All pages accessible
- [ ] No 404 errors
- [ ] No 500 errors
- [ ] Contact forms working (if any)
- [ ] Language switching working
- [ ] Responsive design working
- [ ] Cross-browser compatibility

## Post-Deployment Monitoring

### 📈 Analytics & Monitoring
- [ ] Set up error monitoring
- [ ] Configure log monitoring
- [ ] Set up uptime monitoring
- [ ] Monitor page load times

### 🔄 Maintenance
- [ ] Schedule regular backups
- [ ] Plan for updates
- [ ] Monitor security updates
- [ ] Review performance metrics

## Common Issues & Solutions

### ❌ 500 Internal Server Error
**Solution:**
- Check file permissions on `storage/` and `bootstrap/cache/`
- Verify `.env` file is uploaded and configured
- Check server error logs
- Ensure PHP version is 8.1+

### ❌ Assets Not Loading
**Solution:**
- Verify `public/build/` directory is uploaded
- Check `manifest.json` exists
- Ensure web server can serve static files
- Check file permissions on assets

### ❌ Database Connection Error
**Solution:**
- Verify database credentials in `.env`
- Check database server accessibility
- Ensure database user has proper permissions
- Test database connection

### ❌ Page Not Found (404)
**Solution:**
- Check `.htaccess` file is uploaded
- Verify mod_rewrite is enabled
- Ensure `index.php` is in correct location
- Check URL rewriting rules

### ❌ Mixed Content Warnings
**Solution:**
- Update `APP_URL` to use HTTPS
- Ensure all assets are served over HTTPS
- Check for hardcoded HTTP URLs

## Emergency Rollback Plan

If deployment fails:
1. [ ] Keep backup of previous version
2. [ ] Document what went wrong
3. [ ] Restore from backup
4. [ ] Fix issues in development
5. [ ] Test thoroughly before re-deployment

## Support Contacts

- **Hosting Provider:** [Your hosting support]
- **Domain Registrar:** [Your domain support]
- **Development Team:** [Your team contacts]

---

**Deployment Date:** ___________  
**Deployed By:** ___________  
**Version:** ___________  
**Notes:** ___________

