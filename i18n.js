/* تبديل اللغة (عربي / English) — يترجم الواجهة كاملة بدون تغيير بيانات المستخدم */
(function (root) {
  var AR = /[؀-ۿ]/;
  var EX = {
    // ---- أساسي ----
    'تم': 'Done', 'لم تتم': 'Not done', 'تم ✓': 'Done ✓', 'عرض': 'View', 'حفظ': 'Save', 'حذف': 'Delete', 'حذف الكل': 'Delete all',
    'رجوع': 'Back', 'دخول': 'Sign in', 'إلغاء': 'Cancel', 'إضافة': 'Add', 'إغلاق': 'Close', 'تأكيد': 'Confirm', 'حسناً': 'OK',
    'تحديث': 'Refresh', 'تفعيل': 'Enable', 'تبديل': 'Toggle', 'اختياري': 'Optional', 'يوجد': 'Yes', 'لا يوجد': 'None',
    'الاسم': 'Name', 'الوقت': 'Time', 'الوقت (اختياري)': 'Time (optional)', 'الحالة': 'Status', 'الموقع': 'Site', 'القيمة': 'Value',
    'ملاحظات': 'Notes', 'الملاحظات': 'Notes', 'المقاول': 'Contractor', 'الاستشاري': 'Consultant', 'الأسبوع': 'Week', 'اليوم': 'Day',
    'الزيارة': 'Visit', 'الزيارات': 'Visits', 'التاريخ': 'Date', 'التنفيذ': 'Status', 'النوع': 'Type', 'الصور': 'Photos', 'عدد الصور': 'Photos',
    'صورة': 'Photo', 'تصريح': 'Permit', 'نعم، متأكد': 'Yes, I am sure', 'نعم، احذف الكل': 'Yes, delete all', 'نعم، احذفها': 'Yes, delete them',
    'نعم، أنشئ الحسابات': 'Yes, create the accounts', 'تسجيل خروج': 'Sign out', 'هل تريد تسجيل الخروج؟': 'Do you want to sign out?',
    // ---- أيام ونوع ----
    'الأحد': 'Sunday', 'الاثنين': 'Monday', 'الثلاثاء': 'Tuesday', 'الأربعاء': 'Wednesday', 'الخميس': 'Thursday',
    'زيارة مجدولة': 'Scheduled visit', 'زيارة BBC': 'BBC visit', 'زيارة سلامة': 'Safety visit', 'ورشة عمل': 'Workshop',
    'زيارة مقر مقاول': 'Contractor HQ visit', 'زيارة مستودع مقاول': 'Contractor warehouse visit',
    // ---- شريط التنقل والرأس ----
    'هذا الأسبوع': 'This week', 'الأسابيع': 'Weeks', 'الأدوات': 'Tools', 'الإدارة': 'Admin',
    'مخطط الزيارات اليومية': 'Daily Visits Planner', '📋 مخطط الزيارات اليومية': '📋 Daily Visits Planner', 'مخطط الزيارات': 'Visits Planner',
    '52 أسبوعاً': '52 weeks', '52 أسبوعاً · 5 زيارات في الأسبوع': '52 weeks · 5 visits per week', '☁️ متصل': '☁️ Connected',
    '☁️ تم الحفظ': '☁️ Saved', '⏳ جارٍ الحفظ': '⏳ Saving', '⚠️ تعذّر الحفظ': '⚠️ Could not save', 'عرض فقط': 'View only',
    // ---- جدول الأسبوع ----
    'الأسبوع السابق': 'Previous week', 'الأسبوع التالي': 'Next week', 'العودة لهذا الأسبوع': 'Back to this week',
    'لا توجد زيارة — اضغط + للإضافة': 'No visit — tap + to add', 'ابدأ من هنا': 'Start here',
    'استورد جدول زياراتك من ملف Excel أو Word، أو أضف الزيارات بزر + في كل يوم.': 'Import your visits from an Excel or Word file, or add visits with the + button on each day.',
    '📥 استيراد ملف': '📥 Import a file', '⚠️ اليوم خارج نطاق السنة': '⚠️ Today is outside the year range',
    'اجعل هذا الأسبوع هو W1': 'Make this week W1', 'تم: هذا الأسبوع هو W1': 'Done: this week is now W1',
    '🔔 فعّل التذكير اليومي': '🔔 Turn on the daily reminder',
    // ---- تبويب الأسابيع ----
    'خريطة السنة': 'Year map', 'اضغط رقم الأسبوع للانتقال إليه': 'Tap a week number to jump to it', '🔍 ابحث في المواقع والملاحظات': '🔍 Search sites and notes',
    'نتائج البحث': 'Search results', 'لا نتائج': 'No results', '+ إضافة زيارة': '+ Add a visit', 'إضافة زيارة': 'Add a visit',
    // ---- نافذة الزيارة ----
    'زيارة جديدة': 'New visit', 'تعديل الزيارة': 'Edit visit', 'تفاصيل الزيارة': 'Visit details', 'نوع الزيارة': 'Visit type',
    'الموقع / المشروع': 'Site / Project', 'الموقع / الزيارة': 'Site / Visit', 'مثال: محطة توليد القنفذة': 'Example: Qunfudhah power plant',
    'اسم المقاول': 'Contractor name', ' يوجد استشاري': ' Has a consultant', 'يوجد استشاري': 'Has a consultant', 'اسم الاستشاري': 'Consultant name',
    'اسم مكتب الاستشاري': 'Consultant office name', '🪪 صورة تصريح العمل': '🪪 Work permit photo', '🪪 تصريح العمل': '🪪 Work permit',
    '📎 بيانات إضافية': '📎 Extra data', '+ إضافة حقل': '+ Add a field', 'اسم الحقل': 'Field name',
    // ---- تبويب الأدوات ----
    '📥 استيراد من Excel أو Word': '📥 Import from Excel or Word', 'اسحب الملف هنا أو اضغط للاختيار': 'Drag the file here or tap to choose',
    '⬇️ تنزيل قالب Excel جاهز (52 أسبوعاً)': '⬇️ Download a ready Excel template (52 weeks)',
    '🔔 التذكير اليومي': '🔔 Daily reminder', 'إشعار يومي': 'Daily notification', 'وقت التذكير': 'Reminder time', 'اختبار الإشعار': 'Test notification',
    '📅 إضافة للتقويم': '📅 Add to calendar', '📆 بداية السنة': '📆 Year start', 'تاريخ بداية الأسبوع الأول (W1) — يُفضّل يوم أحد': 'Start date of the first week (W1) — a Sunday is best',
    '📤 التصدير والنسخ': '📤 Export and backup', 'تصدير Excel': 'Export Excel', 'نسخة احتياطية': 'Backup', 'استرجاع نسخة': 'Restore a backup',
    '🧹 حذف الأسطر غير الصحيحة (مثل Week وPrepared By)': '🧹 Remove invalid rows (such as Week and Prepared By)',
    'الإشعارات محظورة من المتصفح، فعّلها من إعدادات الموقع': 'Notifications are blocked by the browser; enable them in the site settings',
    'المتصفح لا يدعم الإشعارات': 'This browser does not support notifications', 'يعمل عندما تكون صفحة الموقع مفتوحة': 'Works while the site page is open',
    'أيام العمل: الأحد إلى الخميس. تتغير كل التواريخ تلقائياً عند تعديل هذا التاريخ.': 'Work days: Sunday to Thursday. All dates change automatically when you edit this date.',
    'للتذكير المضمون حتى والتطبيق مغلق: نزّل ملف التقويم (.ics) وافتحه على جوالك فتُضاف كل الزيارات مع تنبيه يومي.': 'For a guaranteed reminder even when the app is closed: download the calendar file (.ics) and open it on your phone; all visits are added with a daily alert.',
    'W1 ثم 5 زيارات تحتها، أو جدول بأعمدة (الأسبوع، اليوم، الموقع، ملاحظات).': 'W1 followed by 5 visits under it, or a table with columns (Week, Day, Site, Notes).',
    'يفهم الملف الصيغ مثل:': 'The file formats understood include:',
    'ثم 5 زيارات تحتها، أو جدول بأعمدة (الأسبوع، اليوم، الموقع، ملاحظات).': 'followed by 5 visits under it, or a table with columns (Week, Day, Site, Notes).',
    // ---- الدخول والحساب ----
    'سجّل الدخول لفتح صفحتك': 'Sign in to open your page', 'الرقم الوظيفي': 'Employee number', 'الرمز السري': 'Secret code',
    'مثال: 106315': 'Example: 106315', 'أول مرة: رمزك المؤقت': 'First time: your temporary code', '🔑 الرموز المؤقتة': '🔑 Temporary codes', 'تظهر مرة واحدة فقط. انسخها وسلّم كل شخص رمزه وحده.': 'Shown once only. Copy them and give each person only their own code.', 'نسخ': 'Copy', '🔄 رمز جديد': '🔄 New code', 'رمز جديد': 'New code', 'نعم، رمز جديد': 'Yes, new code', 'لم يتم إعداد مفتاح الخادم بعد': 'Server key is not set up yet', 'حفظت الرموز، إغلاق': 'I saved the codes, close', '🔒 تأمين الحسابات ذات الرمز القديم': '🔒 Secure accounts with the old code', 'رمز سهل التخمين، اختر رمزاً مختلفاً': 'Easy to guess, choose a different code', 'جارٍ الدخول…': 'Signing in…',
    'جارٍ التحميل…': 'Loading…', 'جارٍ تحميل بياناتك…': 'Loading your data…', 'إعادة المحاولة': 'Try again',
    '🔐 اختر رمزك السري': '🔐 Choose your secret code', 'هذا الرمز خاص بك وحدك، ولا يعرفه أحد. استخدمه في كل دخول بعد الآن.': 'This code is yours alone. Use it every time you sign in from now on.',
    'الرمز الجديد (6 خانات أو أكثر)': 'New code (6 characters or more)', 'أعد كتابة الرمز': 'Type the code again', 'حفظ الرمز': 'Save code',
    'الرقم الوظيفي أو الرمز غير صحيح': 'Employee number or code is incorrect', 'اكتب الرقم الوظيفي بالأرقام فقط': 'Type the employee number using digits only',
    'اكتب الرمز السري': 'Type the secret code', 'تحقق من اتصال الإنترنت': 'Check your internet connection',
    'محاولات كثيرة، انتظر قليلاً ثم أعد المحاولة': 'Too many attempts, wait a moment and try again',
    'تعذّر تحميل بياناتك. تحقق من الإنترنت وأعد المحاولة.': 'Could not load your data. Check the internet and try again.',
    'تعذّر الاتصال بالخدمة. تحقق من الإنترنت وأعد المحاولة.': 'Could not connect to the service. Check the internet and try again.',
    'الرمز يجب أن يكون 6 خانات على الأقل': 'The code must be at least 6 characters', 'الرمزان غير متطابقين': 'The two codes do not match',
    'لا تستخدم رقمك الوظيفي كرمز، اختر رمزاً مختلفاً': 'Do not use your employee number as the code; choose a different one',
    'تعذّر الحفظ، سجّل الخروج ثم ادخل وأعد المحاولة': 'Could not save; sign out, sign in and try again',
    'تم حفظ رمزك السري ✓': 'Your secret code was saved ✓',
    // ---- الإدارة ----
    '➕ إضافة موظف': '➕ Add an employee', 'اسم الموظف': 'Employee name', '📥 من ملف Excel': '📥 From an Excel file',
    'يدخل الموظف باسمه كما كتبته هنا ورمزه المؤقت الذي يظهر لك بعد الإضافة، ثم يختار رمزاً سرياً خاصاً به في أول دخول. ملف Excel بعمودين: الاسم والرقم الوظيفي. المدير الجديد يدخل من أيقونة 🛡️ برمزه المؤقت.': 'The employee signs in with the name you typed here and the temporary code shown after adding, then chooses a personal secret code on first sign-in. Excel file with two columns: name and employee number. A new manager signs in from the 🛡️ icon with the temporary code.',
    'لا يوجد موظفون بعد': 'No employees yet', '⬇️ تصدير بيانات الجميع (Excel)': '⬇️ Export everyone\'s data (Excel)',
    'للقراءة فقط — لا يمكنك التعديل': 'Read only — you cannot edit', 'تمت العملية': 'Done', 'حسابات جديدة:': 'New accounts:', 'موجودة مسبقاً:': 'Already existing:', 'تعذّرت:': 'Failed:',
    // ---- الاستيراد ----
    'تمت قراءة الملف ✅': 'File read successfully ✅', 'دمج مع الحالي': 'Merge with current', 'استبدال الكل': 'Replace all',
    'لم أجد زيارات': 'No visits found', 'جارٍ قراءة الملف…': 'Reading the file…', 'تعذّرت قراءة الملف': 'Could not read the file',
    'نوع غير مدعوم': 'Unsupported type', 'الملف غير صالح': 'The file is not valid', 'جارٍ تجهيز الصور…': 'Preparing the photos…',
    'تعذّر قراءة إحدى الصور': 'Could not read one of the photos', 'تعذّر رفع صورة، تحقق من الاتصال': 'Could not upload a photo; check the connection',
    'لم أجد أسماء وأرقاماً في الملف': 'No names and numbers found in the file', 'تعذّر إنشاء الملف': 'Could not create the file',
    'جارٍ التنزيل…': 'Downloading…', 'جارٍ التنزيل… افتح الملف على جوالك': 'Downloading… open the file on your phone',
    'جارٍ تجهيز النسخة (قد تستغرق قليلاً مع صور التصريح)…': 'Preparing the backup (may take a moment with photos)…',
    'تم استرجاع النسخة ✓': 'Backup restored ✓', 'لا توجد زيارات لتصديرها': 'There are no visits to export',
    'لا توجد أسطر غير صحيحة': 'There are no invalid rows', 'تم الحذف': 'Deleted', 'تم حذف الكل': 'All deleted', 'تم الحفظ ✓': 'Saved ✓',
    'اكتب اسم الموقع أو الزيارة': 'Type the site or visit name', 'اكتب الاسم والرقم الوظيفي (أرقام فقط)': 'Type the name and the employee number (digits only)',
    'الحساب موجود مسبقاً، تم تحديث الاسم': 'The account already exists; the name was updated', 'تعذّر تحميل قائمة الموظفين': 'Could not load the employee list',
    'أحسنت! تم تسجيل الزيارة ✓': 'Well done! Visit recorded ✓', 'تم تحديث تاريخ البداية': 'Start date updated', 'تم حفظ وقت التذكير': 'Reminder time saved',
    'تم تفعيل التذكير اليومي 🔔': 'Daily reminder enabled 🔔', 'تم إيقاف التذكير': 'Reminder turned off', 'لم يتم السماح بالإشعارات': 'Notifications were not allowed',
    'تعذّر إظهار الإشعار على هذا الجهاز': 'Could not show the notification on this device', '📋 تجربة التذكير': '📋 Reminder test',
    'هكذا سيظهر إشعارك اليومي': 'This is how your daily notification will look', '📋 زياراتك اليوم': '📋 Your visits today',
    'سيتم حذف كل الزيارات المسجلة نهائياً. هل أنت متأكد؟': 'All recorded visits will be permanently deleted. Are you sure?',
    'تأكد أن الملف يحتوي على أسابيع بصيغة': 'Make sure the file contains weeks in the format', 'أو أعمدة (الأسبوع، الموقع).': 'or columns (Week, Site).',
    // ---- أخرى ----
    'زياراتي': 'My visits', 'زيارة': 'Visit', 'تذكير:': 'Reminder:', 'كل الموظفين': 'All employees', 'زياراتي.xlsx': 'my-visits.xlsx', 'زياراتي.ics': 'my-visits.ics',
    'قالب-الزيارات.xlsx': 'visits-template.xlsx', 'زيارات-الموظفين.xlsx': 'employees-visits.xlsx', 'نسخة-احتياطية-الزيارات.json': 'visits-backup.json',
    '📊 ملخص المتابعة': '📊 Follow-up summary', 'عدد الموظفين': 'Employees', 'إجمالي الزيارات': 'Total visits', 'نسبة التنفيذ': 'Completion rate', 'زيارات هذا الأسبوع': 'This week\'s visits',
    'بحث بالاسم أو الرقم الوظيفي': 'Search by name or employee number', '⬇️ تصدير تقرير كل الموظفين (Excel)': '⬇️ Export all employees report (Excel)', '⬇️ تصدير بيانات كل الموظفين (Excel)': '⬇️ Export all employees data (Excel)',
    '🔐 الحساب': '🔐 Account', 'حساب المدير للمتابعة فقط، لا توجد فيه زيارات خاصة.': 'The manager account is for follow-up only and has no visits of its own.', '📤 التقارير': '📤 Reports', 'المدير': 'Manager', 'لوحة المتابعة': 'Follow-up board',
    '👁️ معاينة شاشة المدير': '👁️ Preview manager screen', 'لترى كيف يتابع المدير الموظفين، ببيانات تجريبية لا تمس بياناتك.': 'See how the manager follows employees, using sample data that does not touch yours.', 'فتح العرض التجريبي': 'Open demo',
    '🧪 العرض التجريبي للمدير': '🧪 Manager demo', 'هذه بيانات تجريبية للمعاينة فقط.': 'Sample data for preview only.', 'الخروج من العرض التجريبي': 'Exit demo', 'المدير (عرض تجريبي)': 'Manager (demo)',
    'الإشعارات': 'Notifications', '📣 حالة الإشعارات': '📣 Notification status', 'إذن المتصفح': 'Browser permission', 'التذكير اليومي': 'Daily reminder', 'زيارات اليوم غير المنفذة': 'Today\'s pending visits',
    '✅ مفعّل': '✅ Enabled', '⛔ محظور': '⛔ Blocked', '⏳ لم يُطلب بعد': '⏳ Not requested yet', 'غير مدعوم': 'Not supported', '🔕 متوقف': '🔕 Off', '🔔 يعمل': '🔔 Active',
    'تغيير رمزي السري': 'Change my code', 'العربية / English': 'العربية / English', '👥 إدارة الموظفين': '👥 Manage employees', 'إضافة موظف أو رفع قائمة من Excel، ومتابعة الجميع، من تبويب الإدارة.': 'Add an employee or upload a list from Excel, and follow everyone, from the Admin tab.', 'فتح تبويب الإدارة': 'Open Admin tab',
    'ملف واحد فيه كل زيارات كل الموظفين: الموقع والمقاول والحالة والتاريخ.': 'One file with all visits of all employees: site, contractor, status and date.', '📲 تثبيت التطبيق': '📲 Install the app', 'من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية» ليفتح كتطبيق مستقل.': 'From the browser menu choose "Add to Home screen" to open it as a standalone app.', 'غير متاح في العرض التجريبي': 'Not available in the demo',
    'دخول المدير': 'Manager sign-in', 'للمديرين فقط. أول مرة: رمزك المؤقت ثم تختار رمزك': 'Managers only. First time: your temporary code, then choose your own', 'الرقم الوظيفي للمدير': 'Manager employee number', 'أول مرة: 123456': 'First time: 123456',
    'هذا الحساب ليس حساب مدير. استخدم الدخول العادي.': 'This is not a manager account. Use the normal sign-in.', '✏️ اسمك': '✏️ Your name', 'يظهر اسمك في قوائم الإدارة. يمكنك تغييره لاحقاً.': 'Your name appears in admin lists. You can change it later.', 'اكتب اسمك': 'Enter your name', 'تم حفظ الاسم ✓': 'Name saved ✓',
    '✏️ تعديل اسمي': '✏️ Edit my name', 'الصلاحية': 'Role', 'موظف': 'Employee', 'مدير (يتابع ويضيف موظفين ومديرين)': 'Manager (follows up and adds employees and managers)', '🛡️ المديرون': '🛡️ Managers', 'لا يوجد': 'None', 'إزالة': 'Remove', 'تمت الإزالة': 'Removed', 'تعذّرت الإزالة': 'Could not remove',
    '⚙️ إدارة هذا الموظف': '⚙️ Manage this employee', 'تاريخ بداية السنة (W1) — يُفضّل يوم أحد': 'Year start date (W1) — preferably a Sunday', '📥 رفع ملف Excel أو Word لهذا الموظف': '📥 Upload an Excel or Word file for this employee',
    'الملف يُضاف لهذا الموظف وحده. تظهر بياناتك للقراءة فقط عدا هذين الأمرين.': 'The file is added to this employee only. Everything else stays read-only.', 'تم تحديث تاريخ بداية السنة لهذا الموظف ✓': 'Year start date updated for this employee ✓',
    '👤 بياناتي': '👤 My details', 'الرقم الوظيفي': 'Employee number', 'يحدده المدير': 'Set by the manager', '✏️ تعديل الاسم': '✏️ Edit name', 'اكتب اسمك': 'Enter your name', 'الرقم الذي حدده المدير': 'The number set by the manager', 'تم الحفظ': 'Saved',
    'الإشعارات محجوبة داخل معاينة Claude. جرّبها من الرابط المنشور على موقعك.': 'Notifications are blocked inside the Claude preview. Try them from the link published on your site.',
    'هذا المتصفح لا يدعم الإشعارات. على الآيفون لا تعمل إشعارات المواقع إلا بعد إضافة الموقع للشاشة الرئيسية.': 'This browser does not support notifications. On iPhone, website notifications only work after adding the site to the Home screen.',
    'الإشعارات تحتاج رابطاً آمناً يبدأ بـ https.': 'Notifications need a secure link starting with https.', 'الإشعارات محظورة. من إعدادات المتصفح للموقع اختر: الإشعارات ← السماح.': 'Notifications are blocked. In the browser site settings choose Notifications → Allow.',
    'أُرسل الإشعار. إن لم يظهر فتحقق من إعدادات إشعارات الجهاز': 'Notification sent. If it does not appear, check your device notification settings.',
    'الإشعار اليومي يعمل عندما تكون صفحة الموقع مفتوحة في المتصفح وقت التذكير. للتذكير المضمون حتى والموقع مغلق تماماً: نزّل ملف التقويم (.ics) وافتحه على جوالك فتُضاف كل الزيارات مع تنبيه يومي.': 'The daily notification works while the site page is open in the browser at reminder time. For a guaranteed reminder even when the site is fully closed: download the calendar file (.ics) and open it on your phone, so all visits are added with a daily alert.',
    '📲 الشاشة الرئيسية': '📲 Home screen', '✅ أنت تفتح الموقع من الشاشة الرئيسية.': '✅ You are opening the site from the Home screen.', '📲 إضافة إلى الشاشة الرئيسية': '📲 Add to Home screen',
    'تظهر أيقونة على شاشة جوالك تفتح الموقع مباشرة.': 'An icon appears on your phone screen that opens the site directly.', '➕ إضافة الآن': '➕ Add now', 'تمت الإضافة إلى الشاشة الرئيسية ✓': 'Added to the Home screen ✓',
    'في الآيفون (متصفح Safari): اضغط زر المشاركة ⬆️ في أسفل الشاشة، ثم اختر «إضافة إلى الشاشة الرئيسية»، ثم إضافة.': 'On iPhone (Safari): tap the Share button ⬆️ at the bottom, then choose "Add to Home Screen", then Add.',
    'في أندرويد (متصفح Chrome): اضغط القائمة ⋮ أعلى الشاشة، ثم اختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق»، ثم إضافة.': 'On Android (Chrome): tap the menu ⋮ at the top, then choose "Add to Home screen" or "Install app", then Add.',
    'صور التصريح': 'Permit photos', 'صورة التصريح': 'Permit photo',
    'نتيجة الزيارة': 'Visit result', 'غير محددة': 'Not set', '✅ إيجابية': '✅ Positive', '⚠️ سلبية': '⚠️ Negative',
    'وصف المهمة': 'Task description', 'اكتب وصف المهمة': 'Write the task description', 'مثال: القنفذة': 'Example: Qunfudhah',
    'نوع الورشة': 'Workshop type', 'اكتب نوع الورشة': 'Write the workshop type', 'عدد العمالة (الموظفين)': 'Workforce count (employees)', 'عدد العمالة (المقاولين)': 'Workforce count (contractors)', 'العمالة': 'Workforce', 'موظفون': 'Employees', 'مقاولون': 'Contractors',
    '👥 الموظفون': '👥 Employees', '📍 الموقع الكامل': '📍 Full location', 'الموقع الكامل': 'Location', 'العنوان أو وصف الموقع كاملاً': 'Address or full description of the location', 'وجدت': 'Found', 'زيارة موزعة على': 'visits across', 'أسبوعاً.': 'weeks.', 'أسبوعاً': 'weeks', 'تم إنشاء': 'Created'
  };

  // أنماط للنصوص المتغيرة (تُطبَّق على النص كاملاً أو على كل جزء مفصول بـ " · ")
  var PT = [
    [/^نحن في W(\d+) من 52$/, 'We are in W$1 of 52'],
    [/^(\d+) زيارة$/, '$1 visits'],
    [/^(\d+) زيارة مسجلة$/, '$1 visits recorded'],
    [/^(\d+) موظف$/, '$1 employees'],
    [/^موظفون بلا زيارات بعد: (\d+)$/, 'Employees with no visits yet: $1'], [/^هذا الأسبوع: (\d+) من (\d+)$/, 'This week: $1 of $2'],
    [/^تمت (\d+) من (\d+)$/, 'Done $1 of $2'],
    [/^تمت (\d+)$/, 'Done $1'],
    [/^تمت إضافة (.+) ✓$/, 'Added $1 ✓'],
    [/^تم حذف (\d+) سطراً$/, 'Deleted $1 rows'],
    [/^جارٍ الإنشاء (\d+) من (\d+)$/, 'Creating $1 of $2'],
    [/^الرقم الوظيفي: (.+)$/, 'Employee number: $1'],
    [/^المقاول: (.+)$/, 'Contractor: $1'],
    [/^الاستشاري: (.+)$/, 'Consultant: $1'],
    [/^👁️ عرض بيانات: (.+)$/, '👁️ Viewing data of: $1'],
    [/^تعذّرت الإضافة: (.*)$/, 'Could not add: $1'],
    [/^يصلك إشعار كل يوم عند (.+)$/, 'You get a notification every day at $1'],
    [/^لديك (\d+) زيارة اليوم: (.+)$/, 'You have $1 visits today: $2'],
    [/^تاريخ بداية W1 الحالي: (.+)$/, 'Current W1 start date: $1'],
    [/^وجدت (\d+) زيارة موزعة على (\d+) أسبوعاً\.?$/, 'Found $1 visits across $2 weeks.'],
    [/^… و(\d+) زيارة أخرى$/, '… and $1 more visits'],
    [/^وهناك (\d+) أقدم في تبويب الأسابيع$/, 'And $1 older ones in the Weeks tab'],
    [/^تعذّرت قراءة: (.+)$/, 'Could not read: $1'],
    [/^سيتم إنشاء حسابات لـ (\d+) موظف\. متابعة؟$/, 'Accounts will be created for $1 employees. Continue?'],
    [/^سيتم حذف (\d+) سطراً ليست زيارات \(مثل: (.*)\)\. متابعة؟$/, '$1 rows that are not visits will be deleted (such as: $2). Continue?']
  ];

  var LANG = 'ar';
  try { LANG = localStorage.getItem('visits-lang') === 'en' ? 'en' : 'ar'; } catch (e) {}

  function segTr(t) {
    if (EX[t] !== undefined) return EX[t];
    for (var i = 0; i < PT.length; i++) { if (PT[i][0].test(t)) return t.replace(PT[i][0], PT[i][1]); }
    return null;
  }
  function trString(s) {
    if (!s || !AR.test(s)) return s;
    var lead = (/^\s*/.exec(s) || [''])[0], trail = (/\s*$/.exec(s) || [''])[0], t = s.trim();
    var r = segTr(t);
    if (r === null && t.indexOf(' · ') >= 0) {
      var parts = t.split(' · '), ch = false;
      parts = parts.map(function (p) { var x = segTr(p.trim()); if (x !== null) { ch = true; return x; } return p; });
      if (ch) r = parts.join(' · ');
    }
    // الأجزاء التي يلصق فيها الكود نصاً ثابتاً بنص آخر (مثل ': ' أو علامات)
    if (r === null) {
      var keys = Object.keys(EX).filter(function (k) { return k.length > 12 && t.indexOf(k) >= 0; }).sort(function (a, b) { return b.length - a.length; });
      if (keys.length) { r = t; keys.forEach(function (k) { r = r.split(k).join(EX[k]); }); }
    }
    return r === null ? s : lead + r + trail;
  }
  function tr(s) { return LANG === 'en' ? trString(s) : s; }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  function skip(n) { var el = n.nodeType === 1 ? n : n.parentElement; return !el || (el.closest && el.closest('[translate="no"],script,style')); }

  function doNode(n) {
    if (n.nodeType === 3) {
      var v = n.nodeValue;
      if (!AR.test(v) || skip(n)) return;
      var r = trString(v);
      if (r !== v) { if (n.__ar === undefined) n.__ar = v; n.nodeValue = r; }
    } else if (n.nodeType === 1) {
      if (skip(n)) return;
      ATTRS.forEach(function (a) {
        var v = n.getAttribute && n.getAttribute(a);
        if (v && AR.test(v)) { var r = trString(v); if (r !== v) { n.__arA = n.__arA || {}; if (n.__arA[a] === undefined) n.__arA[a] = v; n.setAttribute(a, r); } }
      });
    }
  }
  function walk(root) {
    if (!root) return;
    doNode(root);
    var tw = document.createTreeWalker(root, 1 | 4, null);
    var n; while ((n = tw.nextNode())) doNode(n);
  }
  function restore(root) {
    var tw = document.createTreeWalker(root, 1 | 4, null), n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3 && n.__ar !== undefined) { n.nodeValue = n.__ar; n.__ar = undefined; }
      else if (n.nodeType === 1 && n.__arA) { for (var a in n.__arA) { if (n.__arA[a] !== undefined) n.setAttribute(a, n.__arA[a]); } n.__arA = undefined; }
    }
  }

  var mo = null, busy = false;
  function startObserver() {
    if (mo || typeof MutationObserver === 'undefined') return;
    mo = new MutationObserver(function (list) {
      if (LANG !== 'en' || busy) return;
      busy = true;
      try {
        list.forEach(function (m) {
          if (m.type === 'childList') m.addedNodes.forEach(function (n) { walk(n); });
          else if (m.type === 'characterData') { m.target.__ar = undefined; doNode(m.target); }
          else if (m.type === 'attributes') { if (m.target.__arA) m.target.__arA[m.attributeName] = undefined; doNode(m.target); }
        });
      } finally { busy = false; }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  function apply() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === 'en' ? 'ltr' : 'rtl';
    if (LANG === 'en') {
      busy = true; try { walk(document.body); } finally { busy = false; }
      document.title = 'Daily Visits Planner';
      startObserver();
    } else {
      busy = true; try { restore(document.body); } finally { busy = false; }
      document.title = 'مخطط الزيارات اليومية';
    }
  }
  function setLang(l) {
    LANG = l === 'en' ? 'en' : 'ar';
    try { localStorage.setItem('visits-lang', LANG); } catch (e) {}
    if (root.I18N && root.I18N.onChange) root.I18N.onChange(LANG);
    apply();
  }

  root.I18N = { tr: tr, lang: function () { return LANG; }, setLang: setLang, apply: apply, onChange: null, _EX: EX, _PT: PT, _trString: trString };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.I18N;
})(typeof window !== 'undefined' ? window : globalThis);
