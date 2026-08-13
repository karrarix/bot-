// استدعاء المكتبات المعدلة للتخفي
const { chromium } = require('playwright-extra');
const stealthPlugin = require('puppeteer-extra-plugin-stealth')();

// تفعيل إضافة التخفي لمنع اكتشاف البوت
chromium.use(stealthPlugin);

// دالة مساعدة لعمل تأخير زمني عشوائي (محاكاة التفكير البشري)
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  // 1. تشغيل المتصفح (headless: false يجعلك ترى ما يفعله البوت، اجعله true للاختفاء تماماً)
  const browser = await chromium.launch({ 
    headless: false,
    args: ['--disable-blink-features=AutomationControlled'] // إخفاء علامة الأتمتة الإضافية
  });

  // 2. إنشاء سياق متصفح جديد بإعدادات أبعاد شاشة طبيعية
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });

  const page = await context.newPage();

  try {
    // 3. التوجه إلى الموقع (استبدله برابط الموقع المطلوب)
    console.log("جاري الدخول إلى الموقع...");
    await page.goto('https://example.com', { waitUntil: 'networkidle' });
    await delay(1500 + Math.random() * 1000); // انتظار عشوائي

    // 4. كتابة البريد الإلكتروني حرفاً بحرف (محاكاة الكتابة البشرية)
    console.log("جاري كتابة البريد الإلكتروني...");
    await page.focus('#username'); // استبدل #username بمعرّف الحقل الحقيقي
    await page.keyboard.type('my_email@example.com', { delay: 100 + Math.random() * 100 }); 
    await delay(800);

    // 5. كتابة كلمة المرور
    console.log("جاري كتابة كلمة المرور...");
    await page.focus('#password'); // استبدل #password بمعرّف الحقل الحقيقي
    await page.keyboard.type('MySecurePassword123!', { delay: 90 + Math.random() * 100 });
    await delay(1000);

    // 6. الضغط على زر تسجيل الدخول
    console.log("الضغط على زر تسجيل الدخول...");
    await page.click('#login-button');
    await page.waitForNavigation({ waitUntil: 'networkidle' });

    // 7. الانتقال لصفحة المنتج مباشرة
    console.log("الانتقال لصفحة المنتج...");
    await page.goto('https://example.com');
    await delay(2000);

    // 8. الضغط على زر الشراء أو إضافة للسلة
    console.log("إضافة المنتج للسلة...");
    await page.click('#add-to-cart-button');
    
    console.log("تمت العملية بنجاح! يمكنك الآن إكمال الدفع.");

  } catch (error) {
    console.error("حدث خطأ أثناء تشغيل البوت:", error);
  } finally {
    // انتظر قليلاً قبل إغلاق المتصفح لمشاهدة النتيجة
    await delay(5000);
    await browser.close();
  }
})();


const cookies = await context.cookies();
const fs = require('fs');
fs.writeFileSync('cookies.json', JSON.stringify(cookies));
