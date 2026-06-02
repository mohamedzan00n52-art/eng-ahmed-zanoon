const progress = document.querySelector(".scroll-progress");
const revealItems = document.querySelectorAll(".reveal");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const langButtons = document.querySelectorAll(".lang-button");
const canvas = document.querySelector("#particle-scene");
const chatWidget = document.querySelector("[data-chat-widget]");
const chatLauncher = document.querySelector("[data-chat-launcher]");
const chatPanel = document.querySelector("#portfolio-chat-panel");
const chatClose = document.querySelector("[data-chat-close]");
const chatThread = document.querySelector("[data-chat-thread]");
const chatPromptButtons = document.querySelectorAll("[data-chat-topic]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentLanguage = "en";

const chatReplies = {
  en: {
    skills:
      "Ahmed focuses on LV/MV distribution, cable sizing, voltage drop, short-circuit calculations, panel schedules, PLC basics, classic control, VFDs, and technical office deliverables.",
    project:
      "His graduation project is a hospital electrical design package using smart solutions and renewable energy, covering transformers, generators, UPS, load balancing, cables, voltage drop, short-circuit studies, and MCC panels.",
    experience:
      "Ahmed trained with HA Consulting Group on automation and PLC systems, and with Eduneers on power systems design, shop drawings, BOQs, material submittals, LV/MV systems, and low-current systems.",
    contact:
      "You can contact Ahmed by email at engahmedzanoon89@gmail.com or WhatsApp at 01211791701. The buttons below open both directly.",
  },
  ar: {
    skills:
      "يركز أحمد على تصميم الجهد المنخفض والمتوسط، اختيار الكابلات، حسابات هبوط الجهد والقصر، جداول اللوحات، أساسيات PLC، التحكم الكلاسيكي، مغيرات السرعة، وأعمال المكتب الفني.",
    project:
      "مشروع تخرجه هو تصميم كهربائي لمستشفى باستخدام الحلول الذكية والطاقة المتجددة، ويشمل المحولات والمولدات وUPS وتوازن الأحمال والكابلات وهبوط الجهد وحسابات القصر ولوحات MCC.",
    experience:
      "تدرب أحمد في HA Consulting Group على الأتمتة وأنظمة PLC، وتدرب في Eduneers على تصميم أنظمة القوى والرسومات التنفيذية وجداول الكميات واعتماد المواد وأنظمة الجهد المنخفض والمتوسط والتيار الخفيف.",
    contact:
      "يمكنك التواصل مع أحمد عبر البريد engahmedzanoon89@gmail.com أو واتساب 01211791701. الأزرار بالأسفل تفتح طرق التواصل مباشرة.",
  },
};

const translations = {
  ar: {
    title: "أحمد زنون حشيش | مهندس قوى وآلات كهربائية",
    description:
      "محفظة أعمال ثنائية اللغة لأحمد زنون حشيش، مهندس قوى وآلات كهربائية متخصص في توزيع القدرة، الأتمتة، الطاقة المتجددة، وأعمال المكتب الفني.",
    text: {
      "brand.name": "أحمد زنون",
      "nav.about": "نبذة",
      "nav.education": "التعليم",
      "nav.project": "مشروع التخرج",
      "nav.skills": "المهارات",
      "nav.experience": "الخبرات",
      "nav.contact": "تواصل",
      "hero.eyebrow": "أنظمة القوى / الأتمتة / MEP",
      "hero.name": "أحمد زنون حشيش",
      "hero.title": "مهندس قوى وآلات كهربائية",
      "hero.lede":
        "أصمم أنظمة قوى كهربائية موثوقة مع التركيز على شبكات التوزيع، الأتمتة، دمج الطاقة المتجددة، والحلول الهندسية الذكية.",
      "hero.projects": "عرض المشاريع",
      "hero.cv": "تحميل السيرة الذاتية",
      "hero.contact": "تواصل معي",
      "stats.grade": "امتياز",
      "stats.project": "المشروع",
      "stats.gpa": "جيد جدًا",
      "stats.education": "التقدير",
      "stats.grad": "يونيو 2026",
      "stats.graduation": "التخرج",
      "about.eyebrow": "نبذة",
      "about.title": "هندسة قوى عملية تجمع بين التصميم والتحكم والتنفيذ.",
      "about.body":
        "أنا مهندس قوى وآلات كهربائية لدي اهتمام قوي بأنظمة توزيع القدرة، التحكم الآلي، الأتمتة الصناعية، وحلول الطاقة المستدامة. أركز على تطبيق الحسابات الهندسية وأدوات التصميم وحل المشكلات العملية للوصول إلى أنظمة كهربائية موثوقة وفعالة.",
      "education.eyebrow": "التعليم",
      "education.title": "أساس أكاديمي في هندسة القوى والآلات الكهربائية.",
      "education.university": "جامعة بنها، كلية الهندسة بشبرا",
      "education.department": "قسم هندسة القوى والآلات الكهربائية",
      "education.gradLabel": "التخرج",
      "education.gradValue": "يونيو 2026",
      "education.gradeLabel": "التقدير",
      "education.gradeValue": "جيد جدًا",
      "project.eyebrow": "مشروع التخرج",
      "project.title":
        "تصميم الأنظمة الكهربائية لمستشفى باستخدام الحلول الذكية والطاقة المتجددة",
      "project.body":
        "مشروع تصميم كهربائي متكامل لمبنى مستشفى مع دمج الحلول الذكية والطاقة المتجددة. شمل دوري تنسيق وقيادة الفريق، اختيار المحولات والمولدات وأنظمة UPS، إعداد حسابات جداول اللوحات وتوازن الأحمال، اختيار الكابلات، حسابات هبوط الجهد، حسابات القصر، اختيار لوحات MCC، وتحديد طرق بدء تشغيل المحركات ضمن تصميمات MEP.",
      "project.degreeLabel": "تقدير المشروع",
      "project.degree": "امتياز",
      "skills.eyebrow": "المهارات الأساسية",
      "skills.title": "قدرات في تصميم القوى والأتمتة وأعمال المكتب الفني.",
      "skills.powerDistribution": "أنظمة توزيع القدرة",
      "skills.lvMv": "تصميم كهربائي جهد منخفض ومتوسط",
      "skills.cable": "اختيار الكابلات",
      "skills.voltage": "حسابات هبوط الجهد",
      "skills.shortCircuit": "حسابات القصر",
      "skills.panel": "جداول اللوحات",
      "skills.selection": "اختيار المحولات والمولدات وأنظمة UPS",
      "skills.mcc": "لوحات MCC",
      "skills.control": "أنظمة التحكم",
      "skills.plc": "برمجة PLC",
      "skills.classic": "التحكم الكلاسيكي",
      "skills.starters": "بادئات تشغيل المحركات",
      "skills.vfd": "مغيرات السرعة VFD",
      "skills.sensors": "الحساسات واستكشاف الأعطال",
      "skills.office": "هندسة المكتب الفني",
      "skills.boq": "جداول الكميات والحصر",
      "skills.drawings": "الرسومات التنفيذية",
      "skills.lowCurrent": "أنظمة التيار الخفيف",
      "tools.eyebrow": "أدوات البرمجيات",
      "tools.title": "برامج هندسية مناسبة لاحتياجات الاستشاريين والمقاولين.",
      "experience.eyebrow": "التدريب والخبرة",
      "experience.title": "تدريب عملي في الأتمتة وتصميم القوى وأعمال المكتب الفني.",
      "experience.ha.period": "يوليو 2024 إلى سبتمبر 2024",
      "experience.ha.company": "مجموعة HA للاستشارات",
      "experience.ha.role": "متدرب",
      "experience.ha.focus":
        "أنظمة التحكم، برمجة PLC، Siemens S7-1200، وحدات Schneider وDelta وWecon، دوائر التحكم الكلاسيكي، ATS، بادئات تشغيل المحركات، تصحيح معامل القدرة، الحساسات الصناعية، مغيرات سرعة محركات التيار المتردد، TIA Portal، Factory I/O، EKTS، LogixPro، استكشاف الأعطال، وأنظمة الأتمتة.",
      "experience.eduneers.period": "يونيو 2025 إلى سبتمبر 2025",
      "experience.eduneers.company": "Eduneers للتدريب والحلول الهندسية",
      "experience.eduneers.role": "متدرب تصميم أنظمة قوى كهربائية",
      "experience.eduneers.focus":
        "تصميم أنظمة القوى الكهربائية من المفهوم حتى التصميم التفصيلي، الحسابات، الرسومات، المواصفات، AutoCAD، Dialux، ETAP، Ecodial، أعمال المكتب الفني، الرسومات التنفيذية، جداول الكميات، اعتماد المواد، الحصر، أنظمة الجهد المنخفض والمتوسط، هندسة الموقع، وأنظمة التيار الخفيف.",
      "projects.eyebrow": "المشاريع",
      "projects.title": "مشاريع تطبيقية تربط بين الحسابات والتصميم والتحكم والمحاكاة.",
      "projects.hospital.title": "أنظمة كهربائية لمستشفى",
      "projects.hospital.body": "مشروع تخرج باستخدام الحلول الذكية والطاقة المتجددة.",
      "projects.power.title": "مزود قدرة بخرج سالب",
      "projects.power.body": "مشروع لتحويل القدرة وتنظيم الجهد.",
      "projects.motor.title": "محاكاة محرك تيار مستمر",
      "projects.motor.body":
        "محاكاة MATLAB لتحليل جهد العضو المتحرك، جهد المجال، السرعة، وسلوك الحمل.",
      "projects.ball.title": "نموذج Ball on Beam",
      "projects.ball.body":
        "نموذج تحكم PID مع تحليل الاستقرار وضبط المتحكم والتغذية الراجعة اللحظية.",
      "volunteering.eyebrow": "التطوع",
      "volunteering.title": "فريق EIT - كلية الهندسة بشبرا",
      "volunteering.role": "عضو نشط، 2022-2024",
      "volunteering.body":
        "طورت معرفة عملية في التحكم الآلي وساهمت في تنسيق الفريق وتنظيم الفعاليات والعمليات الداخلية.",
      "volunteering.badge": "عمل جماعي، تواصل، وثقافة هندسية",
      "languages.eyebrow": "اللغات",
      "languages.title": "ملف التواصل المهني.",
      "languages.arabic": "العربية",
      "languages.native": "اللغة الأم",
      "languages.english": "الإنجليزية",
      "languages.b1": "B1",
      "contact.eyebrow": "تواصل",
      "contact.title":
        "متاح لأدوار هندسة التصميم الكهربائي والأتمتة والموقع والمكتب الفني للمبتدئين.",
      "contact.emailLabel": "البريد الإلكتروني",
      "contact.whatsappLabel": "واتساب",
      "contact.linkedinLabel": "لينكدإن",
      "contact.locationLabel": "الموقع",
      "contact.location": "طوخ، القليوبية، مصر",
      "chat.kicker": "مساعد المحفظة",
      "chat.title": "اسأل عن أحمد",
      "chat.welcome":
        "مرحبًا، يمكنني مساعدتك في معرفة مهارات أحمد، مشروع التخرج، الخبرات التدريبية، أو أفضل طريقة للتواصل معه.",
      "chat.prompt.skills": "المهارات الأساسية",
      "chat.prompt.project": "مشروع التخرج",
      "chat.prompt.experience": "الخبرات التدريبية",
      "chat.prompt.contact": "تواصل مع أحمد",
      "chat.email": "البريد",
      "chat.whatsapp": "واتساب",
      "chat.launcher": "اسأل أحمد",
      "footer.name": "أحمد زنون حشيش",
      "footer.title": "مهندس قوى وآلات كهربائية",
    },
  },
};

const defaultText = new Map();

document.querySelectorAll("[data-i18n]").forEach((element) => {
  defaultText.set(element.dataset.i18n, element.textContent);
});

function updateProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progress.style.width = `${Math.min(100, Math.max(0, ratio * 100))}%`;
}

function closeNavigation() {
  navLinks?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

function applyLanguage(language) {
  const isArabic = language === "ar";
  const dictionary = translations[language]?.text || {};
  currentLanguage = isArabic ? "ar" : "en";

  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = isArabic
    ? translations.ar.title
    : "Ahmed Zanoon Hashish | Electrical Power & Machines Engineer";

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = isArabic
      ? translations.ar.description
      : "Premium bilingual portfolio for Ahmed Zanoon Hashish, Electrical Power & Machines Engineer focused on power distribution, automation, renewable energy, and technical office workflows.";
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = isArabic ? dictionary[key] || defaultText.get(key) : defaultText.get(key);
  });

  langButtons.forEach((button) => {
    const active = button.dataset.lang === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  updateChatLabels();
  document.querySelectorAll(".chat-message.is-generated").forEach((message) => message.remove());
  closeNavigation();
}

function updateChatLabels() {
  if (!chatLauncher || !chatClose) return;

  chatLauncher.setAttribute(
    "aria-label",
    currentLanguage === "ar" ? "افتح مساعد أحمد" : "Open Ahmed assistant",
  );
  chatClose.setAttribute(
    "aria-label",
    currentLanguage === "ar" ? "إغلاق المحادثة" : "Close chat",
  );
}

function setChatOpen(isOpen) {
  if (!chatPanel || !chatLauncher) return;

  chatPanel.hidden = !isOpen;
  chatWidget?.classList.toggle("is-open", isOpen);
  chatLauncher.setAttribute("aria-expanded", String(isOpen));
}

function addChatMessage(text) {
  if (!chatThread) return;

  const message = document.createElement("article");
  message.className = "chat-message bot is-generated";
  const avatar = document.createElement("span");
  const paragraph = document.createElement("p");

  avatar.className = "chat-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "AZ";
  paragraph.textContent = text;

  message.append(avatar, paragraph);
  chatThread.append(message);
  chatThread.scrollTop = chatThread.scrollHeight;
}

function updateParallax() {
  if (reduceMotion) return;

  document.querySelectorAll(".parallax-image").forEach((image) => {
    const rect = image.getBoundingClientRect();
    const windowHeight = window.innerHeight || 1;
  const progressRatio = (rect.top + rect.height * 0.5 - windowHeight * 0.5) / windowHeight;
  const offset = Math.max(-10, Math.min(10, progressRatio * -12));
  image.style.transform = `scale(1.025) translate3d(0, ${offset}px, 0)`;
  });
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
  { threshold: 0.14 },
);

revealItems.forEach((item) => observer.observe(item));

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeNavigation();
  }
});

langButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang || "en"));
});

chatLauncher?.addEventListener("click", () => {
  setChatOpen(Boolean(chatPanel?.hidden));
});

chatClose?.addEventListener("click", () => {
  setChatOpen(false);
  chatLauncher?.focus();
});

chatPromptButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const topic = button.dataset.chatTopic;
    const reply = topic ? chatReplies[currentLanguage]?.[topic] : "";

    if (reply) {
      addChatMessage(reply);
    }
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && chatPanel && !chatPanel.hidden) {
    setChatOpen(false);
    chatLauncher?.focus();
  }
});

window.addEventListener("scroll", () => {
  updateProgress();
  updateParallax();
}, { passive: true });

window.addEventListener("resize", () => {
  updateProgress();
  updateParallax();
});

if (window.lucide) {
  window.lucide.createIcons({
    attrs: {
      "stroke-width": 2,
    },
  });
}

function initParticles() {
  if (!canvas || reduceMotion) {
    return;
  }

  const context = canvas.getContext("2d");
  const particles = [];
  const particleCount = 14;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * ratio);
    canvas.height = Math.floor(rect.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function seedParticles() {
    particles.length = 0;
    const rect = canvas.getBoundingClientRect();

    for (let index = 0; index < particleCount; index += 1) {
      particles.push({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.07,
        size: 1.2 + Math.random() * 1.8,
      });
    }
  }

  function draw(time) {
    const rect = canvas.getBoundingClientRect();
    context.clearRect(0, 0, rect.width, rect.height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -20) particle.x = rect.width + 20;
      if (particle.x > rect.width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = rect.height + 20;
      if (particle.y > rect.height + 20) particle.y = -20;

      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 130) {
          context.strokeStyle = `rgba(0, 200, 255, ${0.055 * (1 - distance / 130)})`;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }

      const pulse = 0.5 + Math.sin(time * 0.0018 + index) * 0.5;
      context.fillStyle = `rgba(0, 200, 255, ${0.12 + pulse * 0.16})`;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size + pulse * 1.2, 0, Math.PI * 2);
      context.fill();
    });

    window.__particleFrames = (window.__particleFrames || 0) + 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    seedParticles();
  });

  resize();
  seedParticles();
  requestAnimationFrame(draw);
}

updateProgress();
updateParallax();
window.setPortfolioLanguage = applyLanguage;
const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
applyLanguage(requestedLanguage === "ar" ? "ar" : "en");
initParticles();
