# اوامر تسطيب مشروع الهوية على سيرفر Ubuntu جديد

هذا الملف مرجع عملي للنسخ واللصق على السيرفر الجديد.

بيانات المشروع المثبتة في هذا الملف:

```text
APP_NAME=alhawia
APP_DIR=/var/www/alhawia
SERVER_USER=ubuntu
DOMAIN=ch.alhawia.store
GIT_REPO_SSH=git@github.com:momoqubati-ctrl/newchat.git
NODE_PORT=3002
DB_NAME=alhawia
DB_USER=safarihost_user
DB_PASS=NEW_STRONG_PASSWORD231
SECRET_COINS_KEY=q8R2mN7vL5xT1kH9zP4cW6eF3yU0aD
```

ملاحظة مهمة: هذا الملف يحتوي بيانات تشغيل ثابتة. لا تضع داخله مفاتيح خاصة مثل ملف `~/.ssh/alhawia_github`، ولا ترفع ملف `.env` نفسه الى GitHub.

## 1. تحديث السيرفر وتثبيت المتطلبات

انسخ والصق:

```bash
sudo apt update
sudo apt upgrade -y
sudo apt install -y git curl nginx mysql-server redis-server build-essential
```

## 2. تثبيت Node.js 20 و PM2

انسخ والصق:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x -o nodesource_setup.sh
sudo -E bash nodesource_setup.sh
sudo apt install -y nodejs
node -v
npm -v
sudo npm install -g pm2
```

## 3. منح السيرفر وصول الى GitHub private repository

اذا لم تكن انشأت المفتاح من قبل، انسخ والصق:

```bash
mkdir -p ~/.ssh
chmod 700 ~/.ssh
ssh-keygen -t ed25519 -C "alhawia-new-server" -f ~/.ssh/alhawia_github -N ""
cat ~/.ssh/alhawia_github.pub
```

انسخ السطر الذي يبدأ بـ `ssh-ed25519` ثم افتح المستودع في GitHub:

```text
Repository -> Settings -> Deploy keys -> Add deploy key
```

ضع:

```text
Title: alhawia-new-server
Key: الصق المفتاح العام هنا
Allow write access: لا تفعله
```

بعد حفظ المفتاح في GitHub، انسخ والصق على السيرفر:

```bash
cat > ~/.ssh/config <<'EOF'
Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/alhawia_github
    IdentitiesOnly yes
EOF

chmod 700 ~/.ssh
chmod 600 ~/.ssh/alhawia_github ~/.ssh/config
chmod 644 ~/.ssh/alhawia_github.pub
ssh -T git@github.com
```

اذا ظهر سؤال البصمة اكتب:

```text
yes
```

نجاح الاتصال غالباً يظهر برسالة تقول ان GitHub تعرف عليك، حتى لو قال ان shell access غير متاح. هذا طبيعي.

## 4. تجهيز قاعدة البيانات

انسخ والصق:

مهم: لا تحذف علامات الاقتباس حول كلمة المرور. بدون الاقتباس سيظهر خطأ MySQL syntax.

```bash
sudo mysql <<'SQL'
CREATE DATABASE IF NOT EXISTS alhawia CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'safarihost_user'@'localhost' IDENTIFIED WITH mysql_native_password BY 'NEW_STRONG_PASSWORD231';
ALTER USER 'safarihost_user'@'localhost' IDENTIFIED WITH mysql_native_password BY 'NEW_STRONG_PASSWORD231';
GRANT ALL PRIVILEGES ON alhawia.* TO 'safarihost_user'@'localhost';
FLUSH PRIVILEGES;
SQL
```

سبب استخدام `mysql_native_password`: المشروع يستخدم مكتبة Node قديمة باسم `mysql`، وهذه المكتبة لا تدعم طريقة توثيق MySQL 8 الافتراضية `caching_sha2_password`.

## 5. تنزيل المشروع من GitHub

انسخ والصق:

```bash
sudo mkdir -p /var/www
sudo chown -R ubuntu:ubuntu /var/www

cd /var/www
git clone git@github.com:momoqubati-ctrl/newchat.git alhawia
cd /var/www/alhawia
```

اذا كان المجلد موجوداً مسبقاً، استخدم هذا بدلاً من `git clone`:

```bash
cd /var/www/alhawia
git pull --rebase origin main
```

## 6. تجهيز ملف البيئة

انسخ والصق:

```bash
cd /var/www/alhawia

cat > .env <<'EOF'
PORT=3002

DB_HOST=localhost
DB_USER=safarihost_user
DB_PASS=NEW_STRONG_PASSWORD231
DB_NAME=alhawia

APP_OWNER_USERNAME=chatmaster11
APP_OWNER_PASSWORD=roneasmaa5052
APP_OWNER2_USERNAME=chatmaster
APP_OWNER2_PASSWORD=sssaaa7412

SYSTEM_ACCOUNT_USERNAME=safari2023
SYSTEM_ACCOUNT_PASSWORD=safari2023123
SYSTEM_ACCOUNT2_USERNAME=mohammed
SYSTEM_ACCOUNT2_PASSWORD=win();win();

SECRET_COINS_KEY=q8R2mN7vL5xT1kH9zP4cW6eF3yU0aD

DAILY_ROOM_URL=https://s99i.daily.co/czpexg0nbw
JITSI_MEETING_URL=https://meet.jit.si/czpexg0nbw
LIVEKIT_WS_URL=wss://group-z3b4iud3.livekit.cloud
LIVEKIT_API_KEY=APIcPXnBsqFwFrB---
LIVEKIT_API_SECRET=lbsvykE6eNz9gquMBnaQourLZU7UJEM1PWjAqacLXTP
LIVEKIT_TOKEN=
LIVEKIT_ROOM_NAME=

RTC_ICE_SERVERS=[{"urls":"stun:stun.l.google.com:19302"},{"urls":"stun:stun1.l.google.com:19302"}]

SOCKET_REDIS_ENABLED=1
REDIS_URL=redis://127.0.0.1:6379
CHAT_HISTORY_REDIS_LIMIT=60
CHAT_HISTORY_REDIS_TTL_SEC=21600
TYPING_THROTTLE_MS=900
SOCKET_DIAG_ENABLED=0
SOCKET_DIAG_INTERVAL_MS=10000
HOME_PAGE_CACHE_TTL_MS=15000
HOME_HTML_CACHE_TTL_MS=5000
AUTO_CACHE_MAINTENANCE_ENABLED=1
AUTO_CACHE_PRUNE_INTERVAL_MS=120000
AUTO_CACHE_WARMUP_INTERVAL_MS=900000
AUTO_CACHE_WARMUP_STARTUP_DELAY_MS=20000
AUTO_CACHE_TIMER_JITTER_MS=15000
AUTO_CACHE_WARMUP_MAX_HOSTS=3
EOF

chmod 600 .env
```

## 7. تثبيت حزم المشروع وتشغيله

انسخ والصق:

```bash
cd /var/www/alhawia
npm ci --omit=dev
pm2 start ecosystem.config.js
pm2 save
pm2 status
```

## 8. تشغيل PM2 تلقائياً بعد اعادة تشغيل السيرفر

انسخ والصق:

```bash
pm2 startup systemd -u ubuntu --hp /home/ubuntu
```

سيظهر لك امر يبدأ بـ `sudo env ...`.
انسخ الامر الذي يظهر في الطرفية ونفذه كما هو، ثم انسخ والصق:

```bash
pm2 save
```

## 9. اعداد Nginx

انسخ والصق:

```bash
sudo tee /etc/nginx/sites-available/alhawia >/dev/null <<'EOF'
server {
    listen 80;
    server_name ch.alhawia.store;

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
EOF

sudo rm -f /etc/nginx/sites-enabled/default
sudo ln -sf /etc/nginx/sites-available/alhawia /etc/nginx/sites-enabled/alhawia
sudo nginx -t
sudo systemctl restart nginx
```

## 10. فتح المنافذ

انسخ والصق:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable
sudo ufw status
```

## 11. فتح منافذ AWS Security Group

هذه خطوة من لوحة AWS وليست من السيرفر.

افتح:

```text
EC2 -> Instances -> اختر السيرفر -> Security -> Security groups -> Inbound rules -> Edit inbound rules
```

اضف القواعد التالية:

```text
Type: HTTP
Protocol: TCP
Port: 80
Source: 0.0.0.0/0
```

```text
Type: HTTPS
Protocol: TCP
Port: 443
Source: 0.0.0.0/0
```

واترك قاعدة SSH كما هي، ويفضل ان تكون محددة على IP جهازك فقط اذا كان ذلك ممكناً:

```text
Type: SSH
Protocol: TCP
Port: 22
Source: My IP
```

## 12. استيراد قاعدة بيانات قديمة اذا وجدت

اذا لديك ملف نسخة احتياطية اسمه `backup.sql` داخل السيرفر، انسخ والصق:

```bash
mysql -u safarihost_user -p alhawia < backup.sql
```

اذا لا توجد نسخة احتياطية، تجاوز هذه الخطوة.

## 13. فحص التشغيل

انسخ والصق:

```bash
pm2 logs alhawia --lines 50
curl -I http://127.0.0.1:3002
curl -I -H "Host: ch.alhawia.store" http://127.0.0.1
nslookup ch.alhawia.store
curl -I http://ch.alhawia.store
```

اذا نجح الفحص المحلي وفشل الدومين برسالة timeout، فالمشكلة غالباً من AWS Security Group وليس من Nginx.

## 14. اوامر التحديث المستقبلية

انسخ والصق عند كل تحديث:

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

## 15. اوامر مفيدة للمراقبة

انسخ والصق:

```bash
pm2 status
pm2 logs alhawia --lines 100
sudo systemctl status nginx
sudo nginx -t
sudo systemctl status mysql
sudo systemctl status redis-server
```
cd /var/www/alhawia

node <<'NODE'
const mysql = require('mysql');
const Config = require('./config');

const db = mysql.createConnection({
  host: Config.HostDB,
  user: Config.UserDB,
  password: Config.PassDB,
  database: Config.DBDB,
  charset: 'utf8mb4'
});

db.query('SELECT id, powers FROM powers ORDER BY id LIMIT 1', (err, rows) => {
  if (err) throw err;
  if (!rows || !rows.length) throw new Error('powers table is empty');

  const list = JSON.parse(rows[0].powers || '[]');
  const p = list.find(x => x && x.name === 'chatmaster');
  if (!p) throw new Error('chatmaster power not found');

  p.cp = 1;
  p.owner = 1;
  p.hostsettings = 1;
  p.hostcontrols = 1;
  p.hostdomains = 1;
  p.hostcleanup = 1;

  db.query('UPDATE powers SET powers=? WHERE id=?', [JSON.stringify(list), rows[0].id], (err2) => {
    if (err2) throw err2;
    console.log('chatmaster permissions fixed');
    db.end();
  });
});
NODE
-----
cd /var/www/alhawia

cp .env .env.server.backup

git status --short

git stash push -u -m "server-before-update"

git pull --rebase origin main

git stash pop

pm2 restart alhawia --update-env
pm2 status
-----
ec2-13-62-46-191.eu-north-1.compute.amazonaws.com
ec2-13-51-238-45.eu-north-1.compute.amazonaws.com