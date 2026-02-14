// Простой модуль для анимаций появления при скролле
(function initScrollAnimations() {
  const animated = document.querySelectorAll(".fade-in-on-scroll");

  if (!("IntersectionObserver" in window) || animated.length === 0) {
    animated.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -20% 0px",
      threshold: 0.12
    }
  );

  animated.forEach((el) => observer.observe(el));
})();

// Плавный скролл по якорям в шапке
(function initSmoothScroll() {
  const links = document.querySelectorAll("a.nav-link[href^='#'], .site-footer a[href^='#']");

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerOffset = document.querySelector(".main-header")?.offsetHeight || 0;
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset - 16;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    });
  });
})();

// Переключатель цветовой темы фона
(function initThemeToggle() {
  const toggles = document.querySelectorAll(".theme-toggle");
  if (!toggles.length) return;

  let isAlt = false;

  const applyTheme = () => {
    document.body.classList.toggle("theme-alt", isAlt);

    // Меняем схему градиента, если доступен three.js app
    if (window.app && typeof window.app.setColorScheme === "function") {
      // 1 — базовая оранжево‑синяя схема, 2 — альтернативная
      window.app.setColorScheme(isAlt ? 2 : 1);
    }
  };

  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      isAlt = !isAlt;
      applyTheme();
    });
  });
})();

// Слайдер примеров работ (gallery-cards-slider)
(function initCasesSlider() {
  const slides = document.querySelectorAll(".cases-slide");
  if (!slides.length) return;

  let activeIndex = 0;
  slides[activeIndex].classList.add("active");

  const clearActive = () => {
    slides.forEach((slide) => slide.classList.remove("active"));
  };

  slides.forEach((slide, index) => {
    slide.addEventListener("click", () => {
      if (index === activeIndex) return;
      clearActive();
      slide.classList.add("active");
      activeIndex = index;
    });
  });
})();

// Переключатель языка (RU / EN)
(function initLanguageToggle() {
  const buttons = document.querySelectorAll(".lang-toggle");
  if (!buttons.length) return;

  const flags = document.querySelectorAll(".lang-toggle .lang-flag");

  const translations = {
    ru: {
      "nav.about": "О нас",
      "nav.services": "Услуги",
      "nav.cases": "Кейсы",
      "nav.process": "Как работаем",
      "nav.benefits": "Преимущества",
      "nav.telegram": "Написать в Telegram",
      "hero.badge": "Сайты • Боты • Парсеры • Telegram Mini Apps",
      "hero.title": "Разрабатываем IT‑решения, которые приносят деньги, а не проблемы",
      "hero.subtitle":
        "Помогаем предпринимателям и продуктовым командам быстро запускать рабочие сервисы: от лендингов и внутренних CRM до Telegram‑ботов, парсеров и mini apps. Без «пропаданий» и бесконечных правок.",
      "hero.cta.telegram": "Обсудить задачу в Telegram",
      "hero.cta.email": "Написать на почту",
      "hero.meta1.label": "В срок",
      "hero.meta1.value": "фиксируем дедлайны и SLA по связи",
      "hero.meta2.label": "Под ключ",
      "hero.meta2.value": "от идеи и прототипа до запуска и поддержки",
      "hero.card.title": "Что можно запустить с нами",
      "hero.card.li1": "• Лендинги и многостраничные сайты под ваши задачи",
      "hero.card.li2": "• Telegram‑боты для продаж, поддержки и автоматизации",
      "hero.card.li3": "• Парсеры и скраперы для данных и аналитики",
      "hero.card.li4": "• Telegram Mini Apps с нативным UX",
      "hero.card.text":
        "Расскажите, какой результат нужен, — предложим 1–2 понятных варианта реализации с бюджетом и сроками.",
      "about.title": "О нас",
      "about.subtitle": "Команда, которая превращает идеи в работающие продукты",
      "about.text":
        "Мы — команда разработчиков с опытом более 5 лет. Высококвалифицированные специалисты в веб‑разработке, Telegram‑ботах и автоматизации. Работаем на рынке не первый год: за плечами десятки запущенных проектов — от лендингов и корпоративных сайтов до ботов и mini apps.\n\nДелаем не «как получится», а под ваши цели и сроки: прозрачная оценка, фиксированные этапы и результат, которым можно пользоваться. Пишем чистый код, документируем решения и остаёмся на связи после запуска.",
      "services.title": "Что мы делаем",
      "services.subtitle":
        "Объединяем разработку, продуктовое мышление и автоматизацию, чтобы вы получали понятный и измеримый результат.",
      "services.card1.title": "Сайты и лендинги",
      "services.card1.text":
        "Быстрые и адаптивные сайты на современных технологиях. Упор на конверсию, понятную структуру и скорость загрузки.",
      "services.card1.li1": "Продающие лендинги под офферы",
      "services.card1.li2": "Многостраничные сайты и порталы",
      "services.card1.li3": "Интеграции с CRM и аналитикой",
      "services.card2.title": "Telegram‑боты",
      "services.card2.text":
        "Боты, которые реально разгружают команду: заявки, оплаты, уведомления, обучение и поддержка клиентов.",
      "services.card2.li1": "Боты для продаж и воронок",
      "services.card2.li2": "Поддержка и FAQ 24/7",
      "services.card2.li3": "Интеграции с внешними сервисами",
      "services.card3.title": "Парсеры и автоматизация",
      "services.card3.text":
        "Сбор данных, мониторинг конкурентов, отчёты и уведомления — чтобы вы принимали решения на основе цифр, а не интуиции.",
      "services.card3.li1": "Мониторинг цен и ассортимента",
      "services.card3.li2": "Отчёты по KPI и показателям",
      "services.card3.li3": "Интеграция с Google Sheets / CRM",
      "services.card4.title": "Telegram Mini Apps",
      "services.card4.text":
        "Лёгкие web‑приложения внутри Telegram с нативным UX: личные кабинеты, витрины, дэшборды и сервисы.",
      "services.card4.li1": "Mini apps под ваши процессы",
      "services.card4.li2": "Микросервисы и внутренние панели",
      "services.card4.li3": "Готовность к масштабированию",
      "cases.title": "Примеры наших работ",
      "cases.subtitle":
        "Ниже — выборка реальных проектов: сайты, лендинги, Telegram‑боты и мини‑приложения.",
      "cases.slide1": "Лендинг для IT‑сервиса",
      "cases.slide2": "Telegram‑бот для продаж",
      "cases.slide3": "Парсер и аналитика данных",
      "cases.slide4": "Mini App внутри Telegram",
      "cases.slide5": "CRM‑панель для команды",
      "process.title": "Как мы будем работать",
      "process.subtitle":
        "Прозрачный процесс, фиксированные этапы и понятные точки контроля — чтобы вы всегда понимали, что происходит с проектом.",
      "process.step1.title": "Созвон или переписка",
      "process.step1.text":
        "Кратко обсуждаем задачу, цели и ограничения по срокам и бюджету. Если нужно — поможем упаковать идею в чёткое ТЗ.",
      "process.step2.title": "Архитектура и оценка",
      "process.step2.text":
        "Предлагаем 1–2 варианта реализации с описанием стеков, сроков и стоимости. Согласуем план работ и формат взаимодействия.",
      "process.step3.title": "Разработка и тесты",
      "process.step3.text":
        "Реализуем фичи небольшими итерациями, показываем промежуточные результаты. Пишем понятный код и документацию.",
      "process.step4.title": "Запуск и поддержка",
      "process.step4.text":
        "Помогаем с выкладкой, настройками домена, хостинга и мониторинга. При необходимости остаёмся на поддержке и развитии.",
      "benefits.title": "Почему с нами комфортно работать",
      "benefits.card1.title": "Всегда на связи",
      "benefits.card1.text":
        "Telegram как основной канал, быстрые ответы и прозрачные договорённости. Никаких «пропаданий» на недели.",
      "benefits.card2.title": "Понимаем бизнес‑цели",
      "benefits.card2.text":
        "Смотрим на задачу не только как разработчики, но и как продукт: важны метрики, окупаемость и скорость выхода в прод.",
      "benefits.card3.title": "Чистый и поддерживаемый код",
      "benefits.card3.text":
        "Структурируем проект по принципам SOLID, закладываем возможность масштабирования и передачи проекта другим разработчикам.",
      "cta.title": "Расскажите о своей задаче — предложим решение в течение 24 часов",
      "cta.text":
        "Кратко опишите, что хотите получить: сайт, бота, парсер или mini app, и какие результаты вас устроят. В ответ получите концепцию реализации, примерный бюджет и сроки.",
      "cta.btn.telegram": "Описать задачу в Telegram",
      "cta.btn.email": "Отправить бриф на почту",
      "popup.title": "Оставить заявку на проект?",
      "popup.text":
        "Расскажите кратко о задаче — вернёмся с предложением по реализации, срокам и бюджету в течение 24 часов.",
      "popup.btn.telegram": "Оставить заявку в Telegram",
      "popup.btn.email": "Отправить бриф на почту",
      "popup.btn.cases": "Посмотреть наши работы",
      "footer.rights": "© 2026 Aiogram.studio. Все права защищены.",
      "footer.up": "Вернуться наверх"
    },
    en: {
      "nav.about": "About us",
      "nav.services": "Services",
      "nav.cases": "Work examples",
      "nav.process": "Process",
      "nav.benefits": "Why us",
      "nav.telegram": "Write in Telegram",
      "hero.badge": "Websites • Bots • Parsers • Telegram Mini Apps",
      "hero.title": "We build IT solutions that make money, not problems",
      "hero.subtitle":
        "We help entrepreneurs and product teams launch working services fast: from landing pages and internal CRMs to Telegram bots, parsers and mini apps. No disappearing, no endless revisions.",
      "hero.cta.telegram": "Discuss your project in Telegram",
      "hero.cta.email": "Email brief",
      "hero.meta1.label": "On time",
      "hero.meta1.value": "We commit to deadlines and clear SLAs for communication",
      "hero.meta2.label": "End‑to‑end",
      "hero.meta2.value": "From idea and prototype to launch and ongoing support",
      "hero.card.title": "What we can launch together",
      "hero.card.li1": "• Landing pages and multi‑page sites tailored to your goals",
      "hero.card.li2": "• Telegram bots for sales, support and automation",
      "hero.card.li3": "• Parsers and scrapers for data and analytics",
      "hero.card.li4": "• Telegram Mini Apps with native UX",
      "hero.card.text":
        "Tell us what result you need — we'll propose 1–2 clear implementation options with budget and timelines.",
      "about.title": "About us",
      "about.subtitle": "A team that turns ideas into working products",
      "about.text":
        "We are a development team with more than 5 years of experience. Highly qualified specialists in web development, Telegram bots and automation. We've been on the market for years: dozens of launched projects — from landing pages and corporate sites to bots and mini apps.\n\nWe deliver to your goals and deadlines: transparent estimates, clear milestones and a result you can actually use. We write clean code, document our work and stay in touch after launch.",
      "services.title": "What we do",
      "services.subtitle":
        "We combine development, product thinking and automation so you get clear, measurable results.",
      "services.card1.title": "Websites and landing pages",
      "services.card1.text":
        "Fast, responsive websites built on modern tech. Focus on conversion, clear structure and load speed.",
      "services.card1.li1": "High‑converting landing pages for your offers",
      "services.card1.li2": "Multi‑page websites and portals",
      "services.card1.li3": "Integrations with CRMs and analytics",
      "services.card2.title": "Telegram bots",
      "services.card2.text":
        "Bots that really offload your team: leads, payments, notifications, onboarding and customer support.",
      "services.card2.li1": "Sales and funnel bots",
      "services.card2.li2": "24/7 support and FAQ",
      "services.card2.li3": "Integrations with external services",
      "services.card3.title": "Parsers and automation",
      "services.card3.text":
        "Data collection, competitor monitoring, reports and alerts — so you decide based on numbers, not guesses.",
      "services.card3.li1": "Price and assortment monitoring",
      "services.card3.li2": "Reports on KPIs and metrics",
      "services.card3.li3": "Integration with Google Sheets / CRM",
      "services.card4.title": "Telegram Mini Apps",
      "services.card4.text":
        "Lightweight web apps inside Telegram with native UX: personal accounts, catalogs, dashboards and services.",
      "services.card4.li1": "Mini apps tailored to your processes",
      "services.card4.li2": "Microservices and internal panels",
      "services.card4.li3": "Ready to scale with your product",
      "cases.title": "Selected projects",
      "cases.subtitle":
        "A snapshot of real projects: websites, landing pages, Telegram bots and mini apps.",
      "cases.slide1": "Landing page for an IT service",
      "cases.slide2": "Telegram bot for sales",
      "cases.slide3": "Parser and data analytics",
      "cases.slide4": "Mini App inside Telegram",
      "cases.slide5": "CRM dashboard for the team",
      "process.title": "How we’ll work together",
      "process.subtitle":
        "Transparent process, clear stages and checkpoints — so you always know what’s happening with the project.",
      "process.step1.title": "Intro call or chat",
      "process.step1.text":
        "We briefly discuss goals, constraints and timelines. If needed, I help turn the idea into a clear spec.",
      "process.step2.title": "Architecture and estimate",
      "process.step2.text":
        "We suggest 1–2 implementation options with stack, scope and timing. We agree on a plan and collaboration format.",
      "process.step3.title": "Development and testing",
      "process.step3.text":
        "We ship features in small iterations, showing interim results. We write clean, well‑documented code.",
      "process.step4.title": "Launch and support",
      "process.step4.text":
        "We help with deployment, domain, hosting and monitoring. If needed, we stay on for support and further growth.",
      "benefits.title": "Why it’s comfortable to work with us",
      "benefits.card1.title": "Always in touch",
      "benefits.card1.text":
        "Telegram as the main channel, fast responses and clear agreements. No disappearing for weeks.",
      "benefits.card2.title": "We understand business goals",
      "benefits.card2.text":
        "We look at the task not only as developers but as a product team: metrics, ROI and time‑to‑market matter.",
      "benefits.card3.title": "Clean, maintainable code",
      "benefits.card3.text":
        "We structure the project following SOLID principles, making it ready to scale and easy to hand over to other developers.",
      "cta.title": "Tell me about your project — I’ll suggest a solution within 24 hours",
      "cta.text":
        "Briefly describe what you want to get: a website, bot, parser or mini app, and what result will suit you. In return you’ll get a concept, rough budget and timelines.",
      "cta.btn.telegram": "Describe your project in Telegram",
      "cta.btn.email": "Send a brief by email",
      "popup.title": "Want to leave a project request?",
      "popup.text":
        "Tell me briefly about your task — I’ll get back with a proposal, timeline and rough budget within 24 hours.",
      "popup.btn.telegram": "Leave a request in Telegram",
      "popup.btn.email": "Send a brief by email",
      "popup.btn.cases": "View our work",
      "footer.rights": "© 2026 Aiogram.studio. All rights reserved.",
      "footer.up": "Back to top"
    }
  };

  let currentLang = "ru";

  const applyLang = () => {
    document.body.classList.toggle("lang-en", currentLang === "en");
    const dict = translations[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const value = dict[key];
      if (value) {
        el.textContent = value;
      }
    });

    flags.forEach((img) => {
      if (currentLang === "en") {
        img.src = "https://flagicons.lipis.dev/flags/4x3/gb.svg";
        img.alt = "English";
      } else {
        img.src = "https://flagicons.lipis.dev/flags/4x3/ru.svg";
        img.alt = "Русский";
      }
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLang = currentLang === "ru" ? "en" : "ru";
      applyLang();
    });
  });

  // начальный язык
  applyLang();
})();

// Popup "оставить заявку" при прокрутке до середины страницы (Bootstrap Modal)
(function initLeadPopup() {
  const modalEl = document.getElementById("leadModal");
  if (!modalEl) return;

  const modal = new bootstrap.Modal(modalEl);
  const casesBtn = document.getElementById("leadModalCasesBtn");

  const STORAGE_KEY = "leadPopupShown";

  if (casesBtn) {
    casesBtn.addEventListener("click", () => {
      modal.hide();
      const target = document.querySelector("#cases");
      if (!target) return;
      const headerOffset = document.querySelector(".main-header")?.offsetHeight || 0;
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset - 16;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    });
  }

  if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;

  const onScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return;

    if (scrollY / docHeight >= 0.5) {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
      modal.show();
      window.removeEventListener("scroll", onScroll);
    }
  };

  window.addEventListener("scroll", onScroll);
})();

// Горизонтальный блок "Наши работы" — вертикальный скролл управляет движением слева направо
(function initOurWorksHorizontalScroll() {
  const section = document.querySelector(".our-works-section");
  const pin = section?.querySelector(".our-works-pin");
  const track = section?.querySelector(".our-works-track");
  const progressBar = section?.querySelector(".our-works-progress-bar");
  const progressValueEl = section?.querySelector(".our-works-progress-value");

  if (!section || !pin || !track) return;

  const panels = track.querySelectorAll(".our-works-panel");
  if (!panels.length) return;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  let sectionTop = 0;
  let sectionHeight = 0;
  let maxHorizontalScroll = 0;
  let viewportHeight = window.innerHeight;
  let isActive = false;

  // Активируем галерею когда верх секции на 50% высоты viewport (без пустого пространства)
  const ACTIVATION_THRESHOLD = 0.5;

  const recalc = () => {
    viewportHeight = window.innerHeight;
    if (window.innerWidth <= 991) {
      viewportHeight = window.innerHeight || window.screen.height;
    }

    const sectionHeightValue = panels.length * viewportHeight;
    section.style.height = `${sectionHeightValue}px`;

    const rect = section.getBoundingClientRect();
    sectionTop = window.scrollY + rect.top;
    sectionHeight = section.offsetHeight;
    maxHorizontalScroll = Math.max(0, track.scrollWidth - window.innerWidth);
  };

  const update = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const rect = section.getBoundingClientRect();

    // Смещение — активируем раньше, чтобы не было пустого пространства
    const activationOffset = viewportHeight * ACTIVATION_THRESHOLD;

    // Прогресс считаем от ранней точки активации
    const effectiveStart = sectionTop - activationOffset;
    const effectiveRange = sectionHeight + activationOffset;
    const scrollProgress = Math.max(0, (scrollY - effectiveStart)) / effectiveRange;
    const progress = clamp(scrollProgress, 0, 1);

    // Активируем когда верх секции входит в viewport (на 50% высоты экрана)
    const isInViewport = rect.top <= activationOffset && rect.bottom > viewportHeight * 0.1;
    const isAtEnd = progress >= 0.995 || rect.bottom <= viewportHeight * 0.2;
    const isScrolledPast = rect.top > activationOffset;

    if (isActive && (isAtEnd || isScrolledPast)) {
      pin.classList.remove("is-active");
      document.body.classList.remove("our-works-active");
      isActive = false;
      track.style.transform = `translateX(0)`;
      if (progressBar) progressBar.style.transform = `scaleX(0)`;
      if (progressValueEl) progressValueEl.textContent = "0";
      return;
    }

    if (isInViewport && !isActive && !isAtEnd) {
      pin.classList.add("is-active");
      document.body.classList.add("our-works-active");
      isActive = true;
    }

    if (!isActive || sectionHeight <= 0 || maxHorizontalScroll <= 0) {
      return;
    }

    const translateX = progress * maxHorizontalScroll;
    track.style.transform = `translateX(-${translateX}px)`;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }
    if (progressValueEl) {
      progressValueEl.textContent = Math.round(progress * 100);
    }
  };

  const onResize = () => {
    recalc();
    update();
  };

  recalc();
  update();

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", onResize);
})();

