# تشغيل Socket.IO Cluster مع Redis (بدون تعديل io.emit)

## 1) تثبيت Redis على السيرفر (Ubuntu)

```bash
sudo apt update
sudo apt install -y redis-server
sudo systemctl enable redis-server
sudo systemctl start redis-server
redis-cli ping
```

المفترض: `PONG`

## 2) تثبيت الحزم داخل المشروع

```bash
cd /var/www/alhawia
npm install
```

## 3) تفعيل Redis Adapter عبر متغيرات البيئة

```bash
export SOCKET_REDIS_ENABLED=1
export REDIS_URL=redis://127.0.0.1:6379
```

إذا تستخدم PM2:

```bash
pm2 restart alhawia --update-env
```

## 4) رفع عدد العمليات (cluster)

```bash
pm2 scale alhawia 2
pm2 save
```

## 5) التحقق من نجاح التفعيل

```bash
pm2 logs alhawia --lines 100
```

ابحث عن:

`[SOCKET-REDIS] Adapter enabled: redis://127.0.0.1:6379`

## 6) التراجع السريع (إذا احتجت)

```bash
pm2 scale alhawia 1
unset SOCKET_REDIS_ENABLED
unset REDIS_URL
pm2 restart alhawia --update-env
```
