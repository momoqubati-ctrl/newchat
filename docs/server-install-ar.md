# اوامر تسطيب مشروع الهوية على سيرفر Ubuntu جديد

هذا الملف مخصص لتجهيز سيرفر جديد وتشغيل المشروع من GitHub.

المشروع يعمل كخدمة Node.js على المنفذ `3002` باستخدام:

- Node.js 20+
- MySQL
- Redis
- PM2
- Nginx reverse proxy

قبل التنفيذ غيّر القيم التالية حسب سيرفرك:

- `<<https://github.com/momoqubati-ctrl/newchat.git>>` رابط مستودع GitHub
- `ch.alhawia.store` اسم الدومين
- `<NEW_STRONG_PASSWORD>` كلمة مرور قاعدة البيانات
- `<f8c7b7e69cc7c8b3b44df9df5d7aa84c89f2e18075c47e0f6cc8e9ad71f3d2a>` مفتاح سري طويل

## 1. تحديث السيرفر وتثبيت المتطلبات

```bash
sudo apt update
sudo apt upgrade -y
sudo apt install -y git curl nginx mysql-server redis-server build-essential
```

## 2. تثبيت Node.js 20 و PM2

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x -o nodesource_setup.sh
sudo -E bash nodesource_setup.sh
sudo apt install -y nodejs

node -v
npm -v

sudo npm install -g pm2
```

## 3. منح السيرفر وصول الى GitHub private repository

الطريقة المفضلة هي استخدام SSH Deploy Key بصلاحية قراءة فقط.

نفذ على السيرفر:

```bash
mkdir -p ~/.ssh
chmod 700 ~/.ssh
ssh-keygen -t ed25519 -C "alhawia-new-server" -f ~/.ssh/alhawia_github -N ""
cat ~/.ssh/alhawia_github.pub
```

انسخ المفتاح الذي ظهر من الامر الاخير، ثم افتح GitHub:

```text
Repository -> Settings -> Deploy keys -> Add deploy key
```

ضع:

```text
Title: alhawia-new-server
Key: المفتاح الذي نسخته من السيرفر
Allow write access: لا تفعله
```

بعد حفظ المفتاح في GitHub، جهز ملف SSH config حتى يستخدم هذا المفتاح مع GitHub:

```bash
nano ~/.ssh/config
```

ضع داخله:

```sshconfig
Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/alhawia_github
    IdentitiesOnly yes
```

ثم اضبط الصلاحيات:

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/alhawia_github ~/.ssh/config
chmod 644 ~/.ssh/alhawia_github.pub
```

ثم اختبر الاتصال من السيرفر:

```bash
ssh -T git@github.com
```

اذا ظهر تحذير البصمة اكتب:

```text
yes
```

رابط المستودع يجب ان يكون بصيغة SSH مثل:

```text
git@github.com:<OWNER>/<REPOSITORY>.git
```

وليس بصيغة HTTPS.

## 4. تجهيز قاعدة البيانات

```bash
sudo mysql
```

نفذ داخل MySQL:

```sql
CREATE DATABASE alhawia CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'alhawia_user'@'localhost' IDENTIFIED BY '<DB_PASSWORD>';
GRANT ALL PRIVILEGES ON alhawia.* TO 'alhawia_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 5. تنزيل المشروع من GitHub

```bash
sudo mkdir -p /var/www
sudo chown -R ubuntu:ubuntu /var/www

cd /var/www
git clone <GIT_REPO_URL> alhawia
cd /var/www/alhawia
```

اذا كان المشروع موجوداً مسبقاً:

```bash
cd /var/www/alhawia
git pull origin main
```

## 6. تجهيز ملف البيئة

```bash
cd /var/www/alhawia
cp .env.example .env
nano .env
```

ضع القيم الاساسية:

```env
PORT=3002

DB_HOST=127.0.0.1
DB_USER=alhawia_user
DB_PASS=<DB_PASSWORD>
DB_NAME=alhawia

SOCKET_REDIS_ENABLED=1
REDIS_URL=redis://127.0.0.1:6379

SECRET_COINS_KEY=<LONG_RANDOM_SECRET>
```

لانشاء مفتاح سري قوي:

```bash
openssl rand -hex 32
```

## 7. تثبيت حزم المشروع وتشغيله

```bash
cd /var/www/alhawia
npm ci --omit=dev
pm2 start ecosystem.config.js
pm2 save
pm2 status
```

## 8. تشغيل PM2 تلقائياً بعد اعادة تشغيل السيرفر

```bash
pm2 startup systemd -u ubuntu --hp /home/ubuntu
```

سيظهر امر يبدأ بـ `sudo env ...`.
انسخ الامر الذي يظهر في الطرفية ونفذه كما هو، ثم نفذ:

```bash
pm2 save
```

## 9. اعداد Nginx

```bash
sudo nano /etc/nginx/sites-available/alhawia
```

ضع الاعداد التالي مع تغيير `<YOUR_DOMAIN>`:

```nginx
server {
    listen 80;
    server_name <YOUR_DOMAIN> www.<YOUR_DOMAIN>;

    client_max_body_size 50m;

    location / {
        proxy_pass http://127.0.0.1:3002;
        proxy_http_version 1.1;

        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_read_timeout 120s;
        proxy_send_timeout 120s;
    }
}
```

تفعيل الاعداد:

```bash
sudo ln -s /etc/nginx/sites-available/alhawia /etc/nginx/sites-enabled/alhawia
sudo nginx -t
sudo systemctl restart nginx
```

## 10. فتح المنافذ

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

## 11. استيراد قاعدة بيانات قديمة اذا وجدت

ارفع ملف النسخة الاحتياطية الى السيرفر، ثم نفذ:

```bash
mysql -u alhawia_user -p alhawia < backup.sql
```

## 12. فحص التشغيل

```bash
pm2 logs alhawia --lines 50
curl -I http://127.0.0.1:3002
curl -I http://<YOUR_DOMAIN>
```

## 13. اوامر التحديث المستقبلية

```bash
cd /var/www/alhawia
git stash push -u -m "before-update"
git pull --rebase origin main
git stash pop
npm ci --omit=dev
pm2 restart alhawia
pm2 status
```

اذا ظهر conflict بعد `git stash pop` لا تنفذ `pm2 restart` الا بعد حل التعارضات.

## 14. اوامر مفيدة للمراقبة

```bash
pm2 status
pm2 logs alhawia --lines 100
sudo systemctl status nginx
sudo nginx -t
sudo systemctl status mysql
sudo systemctl status redis-server
```
