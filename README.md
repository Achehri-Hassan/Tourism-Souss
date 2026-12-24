# Explore Souss

نسخة تطوير محلية. فيها الرئيسية، الوجهات، التصنيفات، البحث، طقس اليوم والنقل (01–06)، وزيد عليهم الإقامات والغرف والتجهيزات والحجوزات والعمولات (07–13). المطاعم والأنشطة باقين فخدمة الفريق.

## من الصفر على Fedora

فك الضغط فمجلد جديد، دخل ليه فـ VS Code وفتح Terminal. خاص Docker Compose وOpenSSL فقط (Bun كيتثبت داخل Docker). السطر الثاني كيولد كلمة سر محلية عشوائية إلا ما كانش عندك ملف .env.

```bash
cd ~/Downloads/Explore-Souss-Hassan
test -f .env || printf 'ADMIN_PASSWORD=%s\n' "$(openssl rand -hex 20)" > .env
docker compose up -d --build
```

افتح http://127.0.0.1:8175 . هاد نسخة تطوير: أي تبديل فـ `frontend/` كيعاود التحميل تلقائياً فالمتصفح، وأي تبديل فـ `backend/` كيبان مباشرة بلا إعادة بناء. إلا كان 8175 مشغول، وقف النسخة القديمة من مجلدها بــ `docker compose stop` قبل تشغيل الجديدة.

- الإدارة فـ http://127.0.0.1:8175/admin . استعمل قيمة ADMIN_PASSWORD من .env. إلا خليتيها خاوية كيتسد الدخول. بعد تبديلها عاود `docker compose up -d --force-recreate php`. ما تنشرش .env.
- زيد VITE_CONTACT_EMAIL فـ .env وعاود `docker compose up -d --force-recreate vite` باش تبدل العنوان التجريبي. ما كاينش إرسال تلقائي.
- باش توقف استعمل `docker compose stop`. ما تمسحش وحدات التخزين.
- إلا كان SELinux كيمنع Docker من قراءة ملفات المشروع فـ Fedora، استعمل :ro,Z عوض :ro فأسطر المجلدات المحلية فقط فـ compose.yaml، وعاود شغل Docker Compose. ما تعطلش SELinux.
- باش تشخص عطب، جرب /api/home وراجع `docker compose logs db php vite`.

## إلا عندك النسخة 01 القديمة

المجلد الجديد كيستعمل قاعدة جديدة. باش تنقل بيانات من النسخة 01 الأصلية، خذ نسخة احتياطية أولاً. الملف database/02-hassan.sql مخصص للبنية الأصلية 01 فقط وكيحدّث معلومات الوجهات الستة الافتراضية. إلا سبق ليك بدّلتي الجداول أو المحتوى، راجع الفروقات قبل التطبيق. ما تشغلوش مرة ثانية ولا فتنصيب جديد.

داخل المشروع القديم بعد دمج الكود ومراجعة التغييرات، وبنفس DB_PASSWORD القديم، شغل قاعدة البيانات ثم طبق التحديث مرة وحدة.

```bash
docker compose up -d db
docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysqldump --no-tablespaces -u souss souss' > ../souss-before-hassan.sql
```

تأكد أن النسخة الاحتياطية فيها الجداول والبيانات قبل ما تكمل.

```bash
docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql --default-character-set=utf8mb4 -u souss souss' < database/02-hassan.sql
docker compose up -d --build
bun install
bun run dev
```

## تجربة الخصائص

1. اختار EN أو FR أو AR. اللغة كتبقى محفوظة فالمتصفح. اللوغو فيه ⵣ واسم سوس بتيفيناغ.
2. اختار Beaches ثم كتب Tag. افتح تغازوت وجرب الصور والموقع والطقس. رجع للخلف للتصفية السابقة. تصنيف الكثبان خاوي باش تجرب مسح الاختيارات.
3. فالإدارة زيد وجهة باللغات الثلاثة، رابط قصير بحال test-place، الإحداثيات، الصورة والتصنيفات. فعّل النشر. باش تربط تصنيف بعدة وجهات عدل كل وجهة. الصور JPG أو PNG أو WebP حتى 5 MB للصورة. الصور المرفوعة عندها روابط عامة، ما ترفعش معلومات خاصة.
4. زيد ناقل واختار وجهة. الثمن بالدرهم. دخل رقم الهاتف وواتساب بالصيغة الدولية بلا فراغات، وحيد علامة المثال غير للمعلومات المؤكدة. بيانات النقل الحالية تجريبية وأزرار التواصل كيبانو غير للخدمات الحقيقية.
5. خبي الوجهة وتأكد أنها اختفات هي والنقل ديالها. حذف تصنيف مرتبط أو وجهة مرتبطة بالنقل محمي من الحذف حتى تفصل الارتباطات.

## الإقامات والحجوزات · 07–13

Docker كيشغّل `database/03-fatima.sql` و`database/04-fatima-hotel-details.sql` تلقائياً مع قاعدة جديدة. إلا كان volume ديال MySQL موجود، خذ نسخة احتياطية وتحقق من الـ schema أولاً، ثم طبّق 03 (إلا ما تطبقش سابقاً) و04 بالترتيب؛ بلا حذف بيانات الوجهات والنقل:

```powershell
Get-Content -Raw -Encoding utf8 database/03-fatima.sql | docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql --default-character-set=utf8mb4 -u souss souss'
Get-Content -Raw -Encoding utf8 database/04-fatima-hotel-details.sql | docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql --default-character-set=utf8mb4 -u souss souss'
```

1. من `/admin` دخل لـ **Hébergements et réservations**. زيد مقدم خدمة بنسبة عمولة، تجهيز، وفندق مربوط بوجهة موجودة. رفع صور الفندق والغرفة بـ JPG أو PNG أو WebP (5 MB للصورة).
2. انشر الفندق وزيد غرفة متوفرة. من جهة الزائر افتح نفس الوجهة، ثم الفندق. الصفحة فيها معرض الصور، التجهيزات، رابط Maps، معلومات الإقامة، وطلب الحجز بلا حساب.
3. الطلب كيتسجّل `pending` قبل ما يبان رابط WhatsApp. الطلبات المعلقة ما كتحجزش المخزون: الإدارة كتعيد حساب التوفر وقت التأكيد، والتأكيدات المتزامنة على نفس المخزون كتتسلسل فـ MySQL. المغادرة والوصول فنفس النهار ديال طلبين مختلفين ممكنين.
4. من تبويب **Réservations** تأكد الطلب من بعد موافقة المؤسسة، أو تلغيه. من بعد وقت الخروج يمكن تسجل الإقامة مكتملة. كتزاد عمولة وحدة بنسبة مقدم الخدمة فداك الوقت. تبويب **Commissions** فيه الدفع والإحصائيات حسب `paid_at`.
5. حذف فندق أو غرفة كيعني أرشفة. تاريخ الحجوزات والعمولات كيبقى محفوظ. الأمثلة الواردة فاختبارات التكامل كتتزاد فالنسخة المعزولة فقط.

### اختبار التكامل

من جذر المشروع، جهّز نسخة معزولة كتستعمل volume خاص بها وبورت `8185` مختلف عن بورت المشروع العادي. المثال لـ PowerShell:

```powershell
$env:ADMIN_PASSWORD = [guid]::NewGuid().ToString('N')
docker compose -p souss-fatima build php vite
docker compose -p souss-fatima up -d --wait db php
docker compose -p souss-fatima run -d --no-deps --name souss-fatima-browser -p 127.0.0.1:8185:5173 vite
bun tests/lodging.integration.ts
```

إلا كان Docker project ديال الاختبار خدام من قبل، استعمل نفس كلمة السر ديال حاوية PHP وطبّق `03-fatima.sql` فـ `-p souss-fatima` إلا مازال الجداول ما موجدينش. الـ test كيضيف بيانات خيالية وكيبدل تواريخ إقامة test باش يتحقق من العمولة، لذلك محدد فـ container والـ project ديال الاختبار. النسخة العادية كتبقى فـ `8175`.

## تنظيم الخدمة

- frontend/src/main.ts للصفحات والتنقل، shared.ts للبيانات والترجمة، admin.ts للإدارة، weather.ts للطقس، style.css للتصميم.
- backend/public/index.php للدخول والمسارات. Home.php للقراءة وManage.php للتعديلات عبر PHP وPDO. /api/home للزوار، /api/admin للمسؤول، والكتابة عبر /api/save و/api/upload.
- database فيها ملفات MySQL بالترتيب. Docker كيشغل Nginx وPHP وMySQL، والبيانات والصور المرفوعة محفوظين فـ data وimages.
- الطقس من Open-Meteo لمدة 15 دقيقة فالمتصفح بتوقيت المغرب. Vite كيستعمل /forecast، والنسخة المبنية كتطلب الخدمة مباشرة من المتصفح. إلا تعذر الاتصال كتبقى الصفحة خدامة. راجع شروط الاستعمال التجاري قبل الإطلاق.
- [مصادر الصور](frontend/public/credits.md). صورة الغلاف توضيحية مولّدة، وصورة الكثبان من مرزوكة للتصنيف فقط. راجع شروط الرخص ونسب الصور للمصورين قبل النشر.
- [دليل الفريق والبطاقات كاملة](README_TEAM.md). هاد الدليل كيشمل حتى المهام المستقبلية.
