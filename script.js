/* =========================================================
   VOLTA — Tesla Service · scripts
   i18n (UK/EN), mobile menu, sticky header, scroll reveal
   ========================================================= */

const I18N = {
  uk: {
    "meta.title": "Teslaervice · Прошивка ключів, FSD, діагностика",
    "meta.desc": "Професійний сервіс виключно для Tesla: прошивка нових ключів, активація FSD, діагностика, заміна Tegra на Intel та інше. Луцьк, Ковель, Рівне. Можливо дистанційно.",
    "brand.sub": "Tesla Service · UA",

    "nav.keys": "Ключі",
    "nav.fsd": "FSD",
    "nav.services": "Послуги",
    "nav.why": "Чому ми",
    "nav.contact": "Контакти",
    "nav.cta": "Зв'язатися",

    "hero.eyebrow": "Сервіс виключно для Tesla",
    "hero.title": "Прошивка ключів, активація <span class=\"accent\">FSD</span> та діагностика для будь-якої Tesla",
    "hero.sub": "Програмні та апаратні рішення від спеціалістів, які працюють тільки з Tesla. Багато послуг — дистанційно. Луцьк, Ковель, Рівне та вся Україна.",
    "hero.cta1": "Замовити послугу",
    "hero.cta2": "Переглянути ціни",
    "hero.chip1": "Можливо дистанційно",
    "hero.chip2": "Оригінальне обладнання",
    "hero.chip3": "Луцьк · Ковель · Рівне",
    "hero.panelTitle": "СУМІСНІСТЬ",
    "hero.roKeys": "Ключі / картки",
    "hero.roFsd": "активація",

    "keys.eyebrow": "Прошивка ключів",
    "keys.title": "Нові ключі — картки або брелки — на всі Tesla",
    "keys.lead": "Прошиваємо нові ключі для будь-якої моделі. Для Model 3 та Model Y можливо виконати дистанційно.",
    "keys.remote": "Можливо дистанційно",
    "keys.popular": "Популярне",
    "keys.from": "від",
    "keys.d1": "Прошивка нових карток або брелків. Швидко, з гарантією роботи.",
    "keys.d2": "Прошивка ключів для Model S будь-якого року з повним налаштуванням.",
    "keys.d3": "Прошивка ключів для Model X. Працюємо з усіма комплектаціями.",
    "keys.order": "Замовити →",
    "keys.note": "Також встановлюємо кастомні картки доступу для зручного користування авто.",

    "fsd.eyebrow": "Увага — флагманська послуга",
    "fsd.title": "Машина буде їздити <span class=\"accent\">сама</span> — як у США",
    "fsd.lead": "Встановлюємо кастомні картки та активуємо функцію Full Self-Driving. Ваша Tesla отримує повний автопілот так само, як на американському ринку.",
    "fsd.li1": "Активація FSD на сумісних моделях",
    "fsd.li2": "Встановлення кастомних карток доступу",
    "fsd.li3": "Налаштування під європейські умови",
    "fsd.citiesLbl": "Працюємо у містах:",
    "fsd.cta": "Дізнатись про активацію",
    "fsd.hudTag": "AUTOPILOT",
    "fsd.hudStatus": "FSD ACTIVE",
    "fsd.metricAuto": "auto",
    "fsd.metricCams": "камери",

    "srv.eyebrow": "Повний спектр",
    "srv.title": "Багато інших послуг для вашої Tesla",
    "srv.lead": "Від діагностики батареї до заміни блоків та відновлення сертифікатів. Багато з цього — дистанційно.",
    "srv.s1t": "Діагностика",
    "srv.s1d": "Виїзна діагностика, оцінка стану батареї та розбалансу, читання й пояснення помилок.",
    "srv.s2t": "Редагування пробігу",
    "srv.s2d": "Коригування показників пробігу з акуратним записом у блоки авто.",
    "srv.s3t": "Встановлення SIM",
    "srv.s3d": "Встановлення SIM-картки та прив'язка для стабільного зв'язку й оновлень.",
    "srv.s4t": "Чистка блоку безпеки",
    "srv.s4d": "Очищення блоків SRS / RCM / RCM2 після спрацювання чи помилок.",
    "srv.s5t": "Підшивка ліхтарів",
    "srv.s5d": "Підшивка жовтих ліхтарів під стандарти EU / Global.",
    "srv.s6t": "Заміна Tegra на Intel",
    "srv.s6d": "Апгрейд медіаблока — заміна Tegra на Intel для швидшої роботи системи.",
    "srv.s7t": "Відновлення сертифікатів",
    "srv.s7d": "Відновлення сертифікатів авто — у багатьох випадках дистанційно.",
    "srv.s8t": "Помилка 403 / оновлення",
    "srv.s8d": "Вирішуємо проблему, коли не приходять оновлення або з'являється помилка 403.",
    "srv.s9t": "Читання помилок ToolBox",
    "srv.s9d": "Діагностика та читання помилок через Tesla ToolBox з поясненням результату.",
    "srv.moreT": "Та багато іншого",
    "srv.moreD": "Не знайшли потрібне? Напишіть — підкажемо рішення для вашої Tesla.",
    "srv.moreCta": "Запитати →",

    "why.eyebrow": "Чому обирають нас",
    "why.title": "Спеціалісти, що працюють лише з Tesla",
    "why.t1": "Тільки Tesla",
    "why.d1": "Ми не розпорошуємось. Глибока спеціалізація на всіх моделях Tesla.",
    "why.t2": "Дистанційно",
    "why.d2": "Багато послуг виконуємо віддалено — без візиту до сервісу.",
    "why.t3": "Прозорі ціни",
    "why.d3": "Фіксована вартість за більшістю послуг. Без прихованих доплат.",
    "why.t4": "Результат",
    "why.d4": "Беремось за складні задачі: 403, сертифікати, заміна блоків.",

    "contact.title": "Готові допомогти вашій Tesla",
    "contact.lead": "Напишіть нам  або зателефонуйте — підберемо рішення та озвучимо вартість.",
    "contact.tg": "Написати в Telegram",
    "contact.call": "+38 063 641 5402",
    "contact.note": "Луцьк · Ковель · Рівне",

    "footer.tag": "Сервіс виключно для Tesla",
    "footer.rights": "Усі права захищено."
  },

  en: {
    "meta.title": "Tesla Service · Key programming, FSD, diagnostics",
    "meta.desc": "Professional service exclusively for Tesla: new key programming, FSD activation, diagnostics, Tegra to Intel swap and more. Lutsk, Kovel, Rivne. Remote possible.",
    "brand.sub": "Tesla Service · UA",

    "nav.keys": "Keys",
    "nav.fsd": "FSD",
    "nav.services": "Services",
    "nav.why": "Why us",
    "nav.contact": "Contact",
    "nav.cta": "Get in touch",

    "hero.eyebrow": "Service exclusively for Tesla",
    "hero.title": "Key programming, <span class=\"accent\">FSD</span> activation & diagnostics for any Tesla",
    "hero.sub": "Software and hardware solutions from specialists who work with Tesla only. Many services done remotely. Lutsk, Kovel, Rivne and across Ukraine.",
    "hero.cta1": "Request a service",
    "hero.cta2": "See pricing",
    "hero.chip1": "Remote possible",
    "hero.chip2": "Genuine equipment",
    "hero.chip3": "Lutsk · Kovel · Rivne",
    "hero.panelTitle": "COMPATIBILITY",
    "hero.roKeys": "Keys / cards",
    "hero.roFsd": "activation",

    "keys.eyebrow": "Key programming",
    "keys.title": "New keys — cards or fobs — for every Tesla",
    "keys.lead": "We program new keys for any model. For Model 3 and Model Y it can be done remotely.",
    "keys.remote": "Remote possible",
    "keys.popular": "Popular",
    "keys.from": "from",
    "keys.d1": "Programming of new cards or fobs. Fast, with a working guarantee.",
    "keys.d2": "Key programming for Model S of any year with full setup.",
    "keys.d3": "Key programming for Model X. We work with all trims.",
    "keys.order": "Order →",
    "keys.note": "We also install custom access cards for convenient use of your car.",

    "fsd.eyebrow": "Attention — flagship service",
    "fsd.title": "The car will drive <span class=\"accent\">itself</span> — just like in the US",
    "fsd.lead": "We install custom cards and activate Full Self-Driving. Your Tesla gets full autopilot just like on the US market.",
    "fsd.li1": "FSD activation on compatible models",
    "fsd.li2": "Installation of custom access cards",
    "fsd.li3": "Tuning for European conditions",
    "fsd.citiesLbl": "We work in:",
    "fsd.cta": "Learn about activation",
    "fsd.hudTag": "AUTOPILOT",
    "fsd.hudStatus": "FSD ACTIVE",
    "fsd.metricAuto": "auto",
    "fsd.metricCams": "cameras",

    "srv.eyebrow": "Full spectrum",
    "srv.title": "Many other services for your Tesla",
    "srv.lead": "From battery diagnostics to module replacement and certificate recovery. Much of it can be done remotely.",
    "srv.s1t": "Diagnostics",
    "srv.s1d": "On-site diagnostics, battery health and imbalance assessment, reading and explaining errors.",
    "srv.s2t": "Mileage editing",
    "srv.s2d": "Mileage adjustment with a clean write to the car's modules.",
    "srv.s3t": "SIM installation",
    "srv.s3d": "SIM card installation and pairing for stable connectivity and updates.",
    "srv.s4t": "Safety module cleaning",
    "srv.s4d": "Cleaning SRS / RCM / RCM2 modules after deployment or errors.",
    "srv.s5t": "Tail light coding",
    "srv.s5d": "Coding of yellow tail lights to EU / Global standards.",
    "srv.s6t": "Tegra to Intel swap",
    "srv.s6d": "MCU upgrade — replacing Tegra with Intel for faster system performance.",
    "srv.s7t": "Certificate recovery",
    "srv.s7d": "Recovery of vehicle certificates — in many cases remotely.",
    "srv.s8t": "Error 403 / updates",
    "srv.s8d": "We fix the issue when updates don't arrive or the 403 error appears.",
    "srv.s9t": "ToolBox error reading",
    "srv.s9d": "Diagnostics and error reading via Tesla ToolBox with a clear explanation.",
    "srv.moreT": "And much more",
    "srv.moreD": "Didn't find what you need? Message us — we'll suggest a solution for your Tesla.",
    "srv.moreCta": "Ask →",

    "why.eyebrow": "Why people choose us",
    "why.title": "Specialists who work with Tesla only",
    "why.t1": "Tesla only",
    "why.d1": "We don't spread thin. Deep specialization across all Tesla models.",
    "why.t2": "Remote",
    "why.d2": "Many services are performed remotely — no visit to the shop needed.",
    "why.t3": "Clear pricing",
    "why.d3": "Fixed price for most services. No hidden fees.",
    "why.t4": "Results",
    "why.d4": "We take on hard tasks: 403, certificates, module replacement.",

    "contact.title": "Ready to help your Tesla",
    "contact.lead": "Message us on Telegram or give us a call — we'll find a solution and quote the price.",
    "contact.tg": "Message to us or call",
    "contact.call": "+38 063 641 5402",
    "contact.note": "Lutsk · Kovel · Rivne",

    "footer.tag": "Service exclusively for Tesla",
    "footer.rights": "All rights reserved."
  }
};

/* ---------- apply translations ---------- */
function applyLang(lang){
  const dict = I18N[lang] || I18N.uk;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k] != null) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const k = el.getAttribute("data-i18n-html");
    if (dict[k] != null) el.innerHTML = dict[k];
  });

  // <title> / meta description
  if (dict["meta.title"]) document.title = dict["meta.title"];
  const md = document.querySelector('meta[name="description"]');
  if (md && dict["meta.desc"]) md.setAttribute("content", dict["meta.desc"]);

  document.documentElement.lang = lang;

  // toggle active state
  document.querySelectorAll(".lang__btn").forEach(b =>
    b.classList.toggle("is-active", b.dataset.lang === lang)
  );

  try { localStorage.setItem("volta_lang", lang); } catch(e){}
}

/* ---------- init language ---------- */
(function initLang(){
  let saved = null;
  try { saved = localStorage.getItem("volta_lang"); } catch(e){}
  const start = saved || (navigator.language || "uk").toLowerCase().startsWith("en") ? "en" : "uk";
  // respect explicit saved value above; default Ukrainian otherwise
  applyLang(saved || "uk");
})();

document.querySelectorAll(".lang__btn").forEach(btn => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

/* ---------- mobile menu ---------- */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
function closeMenu(){ nav.classList.remove("open"); burger.classList.remove("open"); burger.setAttribute("aria-expanded","false"); }
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));

/* ---------- sticky header shadow ---------- */
const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive:true });

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { threshold:0.12, rootMargin:"0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el,i) => {
  el.style.transitionDelay = (Math.min(i,4) * 70) + "ms";
  io.observe(el);
});

/* ---------- current year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
