# خطة اختبار الأداء والتحمل لمشروع الهوية

هذه الخطة مبنية على بنية المشروع الحالية: تطبيق Node.js/Express، Socket.IO للشات والألعاب، MySQL، Redis اختياري لتوزيع Socket.IO، PM2 للتشغيل، وNginx كوكيل عكسي. الهدف هو اختبار الموقع بطريقة قابلة للتكرار مع حفظ نتائج كل تجربة للمقارنة والتحليل.

## 1. نطاق الاختبار

اختبر هذه المسارات لأنها تمثل الحمل الحقيقي على الموقع:

- صفحات HTTP العامة: `/`, `/healthz`, `/readyz`, `/getonline`, `/top10`, `/storieswall`.
- Socket.IO للشات: تسجيل الدخول بأمر `sagin`، دخول غرفة `rjoin`، إرسال رسالة `msg`، الكتابة `typing` و `stopTyping`.
- Socket.IO للعبة الكيرم: `request_waiting_rooms`, `create_room`, `join_waiting_room`, `state_snapshot`, `striker_hit`, `send_chat_message`.
- الرفع: `/upload`, `/pic`, `/picroom` ولكن باختبار منفصل ومحدود حتى لا يمتلئ التخزين.
- لوحة التحكم والمحافظ: `/cp.nd`, `/wallet/topup.nd`, `/agent/topup.nd` باختبارات وظيفية خفيفة فقط، وليس ضغطاً عالياً على عمليات مالية حقيقية.

## 2. قواعد السلامة

- لا تشغل اختبار ضغط عالي على الإنتاج إلا في وقت منخفض الحركة وبموافقة واضحة.
- استخدم حسابات اختبار فقط، ولا تستخدم حسابات مشرف أو وكيل حقيقي في اختبارات الحمل.
- لا تستخدم `pm2 flush` قبل أخذ نسخة من اللوجات المهمة.
- افصل اختبارات القراءة عن اختبارات الكتابة حتى تعرف سبب أي بطء.
- أوقف الاختبار فوراً إذا ظهر معدل أخطاء مرتفع أو بدأت PM2 بإعادة تشغيل العملية.

## 3. تجهيز بيئة الاختبار

على السيرفر:

```bash
cd /var/www/alhawia
npm install
mkdir -p load-tests/reports load-tests/results
cp load-tests/config.env.example load-tests/config.env
```

عدّل `load-tests/config.env` حسب بيئة الاختبار:

```bash
BASE_URL=https://ch.alhawia.store
API_URL=https://ch.alhawia.store
WS_URL=https://ch.alhawia.store
TEST_USERNAME=load_test_user
TEST_PASSWORD=change_me
ROOM_ID=1
```

إذا كان الاختبار محلياً:

```bash
BASE_URL=http://127.0.0.1:3002
API_URL=http://127.0.0.1:3002
WS_URL=http://127.0.0.1:3002
```

## 4. تجهيز مستخدمي اختبار

المشروع يحتوي سكربت لإنشاء مستخدمين:

```bash
npm run loadtest:create-users -- --count=500 --prefix=loaduser --password=LoadTest@123
```

ملاحظات:

- نفذ هذا على قاعدة بيانات اختبار أو staging إن أمكن.
- لا تخلط مستخدمي الاختبار مع مستخدمي الإنتاج بدون وسم واضح مثل `loaduser`.
- بعد الاختبار احذف أو عطّل الحسابات التجريبية إذا كانت على الإنتاج.

## 5. خط الأساس قبل الضغط

احفظ حالة النظام قبل كل اختبار:

```bash
DATE=$(date +%F-%H%M%S)
mkdir -p load-tests/results/$DATE
pm2 status > load-tests/results/$DATE/pm2-before.txt
pm2 logs alhawia --lines 300 > load-tests/results/$DATE/pm2-before.log
free -m > load-tests/results/$DATE/memory-before.txt
df -h > load-tests/results/$DATE/disk-before.txt
uptime > load-tests/results/$DATE/uptime-before.txt
```

إذا كان Redis مستخدماً:

```bash
redis-cli info > load-tests/results/$DATE/redis-before.txt
```

إذا كان MySQL متاحاً:

```bash
mysqladmin status > load-tests/results/$DATE/mysql-before.txt
```

## 6. اختبارات HTTP سريعة

اختبار سريع للصفحة الرئيسية:

```bash
npm run perf:load
```

اختبار أعلى:

```bash
npm run perf:load:high
```

المقاييس المهمة:

- `Req/Sec`
- متوسط زمن الاستجابة
- `p95` و `p99`
- أخطاء `4xx` و `5xx`
- استهلاك CPU و RAM أثناء التشغيل

معيار قبول مبدئي:

- `/healthz` و `/readyz` أقل من 200ms غالباً.
- الصفحة الرئيسية `p95` أقل من 1000ms في اختبار متوسط.
- معدل أخطاء HTTP أقل من 1%.

## 7. اختبارات Artillery الموجودة

المشروع يحتوي ملفات جاهزة داخل `load-tests/profiles`:

```bash
npm run test:load:small
npm run test:load:medium
```

اختبار الضغط العالي:

```bash
npm run test:load:stress
```

بعد اختبار الضغط العالي أنشئ تقرير HTML:

```bash
npm run test:load:report
```

مهم: راجع ملفات `load-tests/profiles/*.yml` قبل التشغيل لأن الهدف مضبوط حالياً على `https://ch.alhawia.store`. لا تشغله على الإنتاج إذا كنت تريد staging أو localhost.

## 8. اختبار Socket.IO واقعي للشات

لعدد كبير من المستخدمين المتصلين والرسائل، استخدم السكربت الموجود:

```bash
node scripts/load-chat-users.js \
  --url=https://ch.alhawia.store \
  --room=1 \
  --count=100 \
  --prefix=loaduser \
  --password=LoadTest@123 \
  --connect-delay=50 \
  --message-every=15000 \
  --messages-per-user=5
```

ارفع الحمل تدريجياً:

```text
25 مستخدم
50 مستخدم
100 مستخدم
250 مستخدم
500 مستخدم
```

لا تنتقل للمرحلة التالية إلا إذا كانت المرحلة الحالية مستقرة.

راقب في خرج السكربت:

- `connected`
- `authenticated`
- `roomJoined`
- `sentMessages`
- `authErrors`

أي فرق كبير بين `connected` و `authenticated` يعني أن تسجيل الدخول أو قاعدة البيانات أصبحت نقطة اختناق.

## 9. اختبار Socket.IO للعبة الكيرم

استخدم الاختبار الموجود:

```bash
npx artillery run load-tests/tests/carrom-socket.yml \
  --output load-tests/reports/carrom-socket.json
```

ثم:

```bash
npx artillery report load-tests/reports/carrom-socket.json \
  --output load-tests/reports/carrom-socket.html
```

راقب:

- زمن الاستجابة لأحداث الغرف.
- ثبات الاتصال.
- عدم ظهور أخطاء في PM2.
- عدم تضخم الذاكرة مع استمرار الاتصالات.

## 10. اختبار الرفع

لا تبدأ بضغط عالي على الرفع. اختبره منفصلاً:

- 5 مستخدمين لمدة دقيقة.
- 10 مستخدمين لمدة دقيقتين.
- تحقق من حجم مجلد `uploads`.
- تحقق من أخطاء `multer`, `sharp`, وحقوق الكتابة.

لا تستخدم صوراً كبيرة جداً في البداية. ارفع الحجم تدريجياً حتى تعرف حد المعالجة.

## 11. مراقبة النظام أثناء الاختبار

افتح جلسة مراقبة أثناء الاختبار:

```bash
pm2 monit
```

أو:

```bash
top
```

راقب:

- CPU: إذا بقي فوق 85% لفترة طويلة فهذا حد خطر.
- RAM: إذا ترتفع ولا تنخفض بعد الاختبار فهذا احتمال تسريب ذاكرة.
- PM2 restarts: أي إعادة تشغيل أثناء الاختبار فشل واضح.
- Redis memory و clients.
- MySQL slow queries أو ارتفاع الاتصالات.
- Nginx status codes و request time.

## 12. حفظ النتائج بعد الاختبار

بعد كل اختبار:

```bash
pm2 status > load-tests/results/$DATE/pm2-after.txt
pm2 logs alhawia --lines 500 > load-tests/results/$DATE/pm2-after.log
free -m > load-tests/results/$DATE/memory-after.txt
df -h > load-tests/results/$DATE/disk-after.txt
uptime > load-tests/results/$DATE/uptime-after.txt
```

إذا كان Redis مستخدماً:

```bash
redis-cli info > load-tests/results/$DATE/redis-after.txt
```

إذا كان MySQL متاحاً:

```bash
mysqladmin status > load-tests/results/$DATE/mysql-after.txt
```

أنشئ ملخصاً لكل تجربة:

```bash
nano load-tests/results/$DATE/summary.md
```

استخدم القالب:

```md
# Load Test Summary

Date:
Environment:
Target:
Git commit:
PM2 mode:
Redis enabled:

Scenario:
Tool:
Duration:
Virtual users / arrival rate:

Results:
- HTTP p95:
- HTTP p99:
- Socket connected:
- Socket authenticated:
- Socket room joined:
- Socket messages sent:
- Error rate:
- Max CPU:
- Max RAM:
- PM2 restarts:

Findings:

Decision:
Pass / Needs optimization / Failed

Next action:
```

## 13. معايير النجاح المقترحة

اعتبر الاختبار ناجحاً إذا:

- لا توجد إعادة تشغيل في PM2.
- معدل الأخطاء أقل من 1%.
- `p95` للصفحات المهمة أقل من 1 ثانية في الحمل المتوسط.
- تسجيل الدخول عبر Socket.IO لا يفشل إلا بنسبة نادرة جداً.
- الرسائل تصل بدون تأخير ملحوظ أو تكرار.
- الذاكرة تستقر بعد انتهاء الاختبار ولا تستمر بالصعود.
- لا تظهر أخطاء قاعدة بيانات أو Redis متكررة.

اعتبره فاشلاً إذا:

- ظهرت أخطاء `5xx` كثيرة.
- PM2 أعاد تشغيل التطبيق.
- `authErrors` ارتفعت في اختبار مستخدمي الشات.
- المستخدمون يتصلون لكن لا يدخلون الغرف.
- الذاكرة تزداد باستمرار مع كل مرحلة.
- Redis أو MySQL يصلان لحد الاتصالات.

## 14. ترتيب التنفيذ المقترح

نفذ الاختبارات بهذا الترتيب:

1. Smoke test: `/healthz`, `/readyz`, الصفحة الرئيسية، دخول مستخدم، دخول غرفة، إرسال رسالة.
2. HTTP baseline: `npm run perf:load`.
3. HTTP أعلى: `npm run perf:load:high`.
4. Artillery small: `npm run test:load:small`.
5. Artillery medium: `npm run test:load:medium`.
6. Socket chat users: 25 ثم 50 ثم 100 مستخدم.
7. Socket chat users: 250 ثم 500 مستخدم فقط إذا كانت النتائج مستقرة.
8. Carrom Socket test.
9. Upload test محدود.
10. Stress test بعد أخذ نسخة من اللوجات ومع مراقبة مباشرة.

## 15. ملاحظات خاصة بالمشروع

- `ecosystem.config.js` يعمل باسم `alhawia` وعلى منفذ `3002`.
- `env_loadtest` يعطل `DDOS_GUARD_ENABLED`، وهذا مناسب لاختبارات الحمل الداخلية، لكن لا تستخدمه لقياس حماية DDoS نفسها.
- Redis مفعّل في إعدادات PM2 عبر `SOCKET_REDIS_ENABLED=1`، لذلك يجب التأكد من أن Redis يعمل قبل اختبار أكثر من instance.
- ملفات Artillery الحالية داخل `load-tests/profiles` و `load-tests/tests` تستخدم هدفاً ثابتاً مثل `https://ch.alhawia.store`؛ غيّر الهدف قبل التشغيل إذا كان الاختبار على staging أو localhost.
- سكربت `loadtest:chat-perf` في `package.json` يشير إلى `scripts/load-chat-perf.js`، ولم يظهر هذا الملف ضمن فحص الملفات الحالي؛ استخدم `scripts/load-chat-users.js` لاختبار الشات إلى أن يتم إنشاء سكربت الأداء المفقود أو تعديل الأمر.
- بعض ملفات الاختبار أو الوثائق القديمة تظهر عليها علامات تلف ترميز عربي في بعض الطرفيات؛ عند تعديلها استخدم UTF-8 وتحقق من النص العربي بعد الحفظ.
- لا تستخدم عمليات مالية حقيقية في اختبار الحمل. اختبر المحافظ والوكلاء وظيفياً وبحذر، واحفظ لقطات ledger قبل وبعد إن كان الاختبار على staging.

## 16. أمر تشغيل آمن بعد التحديث

قبل الاختبار بعد نشر تحديث:

```bash
cd /var/www/alhawia
git stash push -u -m "before-update"
git pull --rebase origin main
git stash pop
pm2 logs alhawia --lines 500 > before-restart.log
pm2 restart alhawia --update-env
pm2 status
pm2 logs alhawia --lines 100
```

بعد التأكد من الاستقرار، نفذ اختبارات الخطة بالترتيب واحفظ النتائج داخل `load-tests/results`.
