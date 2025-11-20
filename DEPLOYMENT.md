# 🚀 Deployment Guide - Azure VM

Website Portfolio Next.js deployment ke Azure VM dengan IP: **20.196.129.29**

## 📋 Prerequisites di VM Azure

Pastikan VM Azure sudah terinstall:
- Ubuntu 20.04+ / Debian 11+
- Node.js 18+ atau 20+
- Nginx
- PM2
- Git

---

## 🛠️ Setup Awal VM (One-time Setup)

### 1. Connect ke VM Azure via SSH

```bash
ssh azureuser@20.196.129.29
# Atau username yang Anda gunakan
```

### 2. Install Node.js (jika belum)

```bash
# Install Node.js 20.x LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify
node -v
npm -v
```

### 3. Install PM2 Globally

```bash
sudo npm install -g pm2

# Setup PM2 startup script
pm2 startup
# Copy dan jalankan command yang muncul (biasanya sudo ...)
```

### 4. Install Nginx

```bash
sudo apt update
sudo apt install nginx -y

# Enable Nginx
sudo systemctl enable nginx
sudo systemctl start nginx
```

### 5. Install Git (jika belum)

```bash
sudo apt install git -y
```

---

## 📦 Deploy Website

### 1. Clone Repository ke VM

```bash
# Buat folder untuk website
sudo mkdir -p /var/www
cd /var/www

# Clone repo
sudo git clone https://github.com/Rendhi915/web-portofolio.git
cd web-portofolio

# Set permission
sudo chown -R $USER:$USER /var/www/web-portofolio
```

### 2. Install Dependencies & Build

```bash
cd /var/www/web-portofolio

# Install dependencies
npm ci

# Build production
npm run build
```

### 3. Setup PM2

```bash
# Create log directory
sudo mkdir -p /var/log/pm2
sudo chown -R $USER:$USER /var/log/pm2

# Start dengan PM2
pm2 start ecosystem.config.js

# Save PM2 process list
pm2 save

# Check status
pm2 status
pm2 logs portfolio-website
```

### 4. Setup Nginx

```bash
# Copy nginx config
sudo cp nginx.conf /etc/nginx/sites-available/portfolio

# Create symbolic link
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/

# Remove default config (opsional)
sudo rm /etc/nginx/sites-enabled/default

# Test nginx config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx
```

### 5. Setup Firewall (Azure Network Security Group)

Di Azure Portal, pastikan **Inbound Rules** mengizinkan:
- Port 80 (HTTP)
- Port 443 (HTTPS) - untuk SSL nanti
- Port 22 (SSH)

---

## 🔄 Update / Re-deploy

Setiap kali ada update code, jalankan di VM:

```bash
cd /var/www/web-portofolio

# Cara 1: Manual
git pull origin main
npm ci
npm run build
pm2 restart ecosystem.config.js

# Cara 2: Gunakan script (lebih cepat)
chmod +x deploy.sh
./deploy.sh
```

---

## 🌐 Akses Website

Setelah deploy berhasil, buka browser:

```
http://20.196.129.29
```

---

## 🔐 Setup SSL dengan Let's Encrypt (Opsional - Butuh Domain)

Jika Anda punya domain yang point ke 20.196.129.29:

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Dapatkan SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal test
sudo certbot renew --dry-run
```

Kemudian uncomment bagian HTTPS di `nginx.conf` dan update domain.

---

## 📊 Monitoring & Management

### PM2 Commands

```bash
# Check status
pm2 status

# View logs
pm2 logs portfolio-website

# Restart
pm2 restart portfolio-website

# Stop
pm2 stop portfolio-website

# Monitor CPU/Memory
pm2 monit
```

### Nginx Commands

```bash
# Test config
sudo nginx -t

# Reload config
sudo systemctl reload nginx

# Restart
sudo systemctl restart nginx

# Check status
sudo systemctl status nginx

# View logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

---

## 🐛 Troubleshooting

### Website tidak bisa diakses?

1. **Check PM2 status**
   ```bash
   pm2 status
   pm2 logs portfolio-website
   ```

2. **Check Nginx status**
   ```bash
   sudo systemctl status nginx
   sudo nginx -t
   ```

3. **Check firewall Azure**
   - Azure Portal → Network Security Group
   - Pastikan port 80 terbuka

4. **Check port 3000 listening**
   ```bash
   sudo netstat -tulpn | grep 3000
   ```

### PM2 error setelah reboot?

```bash
pm2 resurrect
# Atau
pm2 start ecosystem.config.js
pm2 save
```

### Nginx error?

```bash
# Check syntax
sudo nginx -t

# Check logs
sudo tail -f /var/log/nginx/error.log
```

---

## 📁 File Structure di VM

```
/var/www/web-portofolio/
├── .next/                 # Next.js build output
├── node_modules/          # Dependencies
├── public/                # Static assets
├── src/                   # Source code
├── ecosystem.config.js    # PM2 config
├── deploy.sh             # Deployment script
├── nginx.conf            # Nginx config
├── package.json
└── ...
```

---

## 🎯 Performance Tips

1. **Enable gzip di Nginx** ✅ (sudah ada di config)
2. **Cache static assets** ✅ (sudah ada di config)
3. **Use PM2 cluster mode** (untuk high traffic):
   ```javascript
   // ecosystem.config.js
   instances: 'max', // atau angka spesifik
   exec_mode: 'cluster'
   ```

4. **Monitor dengan PM2 Plus** (opsional):
   ```bash
   pm2 link [secret] [public]
   ```

---

## 📞 Support

Jika ada masalah, cek:
- PM2 logs: `pm2 logs`
- Nginx logs: `sudo tail -f /var/log/nginx/error.log`
- Next.js logs: `pm2 logs portfolio-website`

---

**Deployment berhasil!** 🎉

Website Anda sekarang running di: **http://20.196.129.29**
