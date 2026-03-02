/* ═══════════════════════════════════════════════════════════════
   PORTFOLIO — SCRIPTS
═══════════════════════════════════════════════════════════════ */

/* ── Translations ───────────────────────────────────────────── */
const translations = {
  es: {
    'page-title': 'Portafolio | Santiago Botali',
    // Nav
    'nav-about': 'Sobre mí',
    'nav-experience': 'Experiencia',
    'nav-education': 'Estudios',
    'nav-projects': 'Proyectos',
    'nav-contact': 'Contacto',
    // Hero
    'hero-greeting': 'Hola, soy',
    'hero-description': 'Ingeniero en Sistemas especializado en Machine Learning, con experiencia en riesgo financiero, analítica de e-commerce y modelado predictivo. Enfocado en soluciones de IA aplicadas al mundo real.',
    'hero-btn-projects': 'Ver proyectos',
    'hero-btn-contact': 'Contactarme',
    // About
    'about-tag': '01. Sobre mí',
    'about-title': 'Información Personal',
    'about-p1': 'Ingeniero en Sistemas especializado en Machine Learning y sistemas de Inteligencia Artificial, con experiencia en evaluación de riesgo financiero, analítica de e-commerce y modelado predictivo. Enfocado en el desarrollo y despliegue de soluciones de inteligencia artificial basadas tanto en modelos de aprendizaje automático como en sistemas impulsados por LLMs y agentes inteligentes.',
    'about-p2': 'Experiencia práctica en el diseño de arquitecturas RAG (Retrieval-Augmented Generation), orquestación de flujos con modelos de lenguaje utilizando herramientas como LangChain y Claude Code, e integración de modelos de IA en entornos productivos. Sólida base en procesamiento de datos, ingeniería de características y diseño de sistemas de IA escalables.',
    'about-label-name': 'Nombre',
    'about-label-location': 'Ubicación',
    'about-label-email': 'Email',
    'about-label-availability': 'Disponibilidad',
    'about-value-availability': 'Disponible',
    'cv-btn': 'Descargar CV',
    'cv-href': 'assets/CV_ES%20(1).pdf',
    'skills-title': 'Tecnologías',
    // Experience
    'exp-tag': '02. Experiencia',
    'exp-title': 'Trayectoria Laboral',
    'exp1-role': 'Data AI Trainer',
    'exp1-date': 'Abr 2025 — Presente',
    'exp1-bullets': '<li>Colaboré en el desarrollo y refinamiento de Large Language Models (LLMs), con foco en flujos técnicos y evaluaciones basadas en datos.</li><li>Diseñé y curé datasets de alta calidad para prompt engineering, clasificación y transformación de datos.</li><li>Evalué outputs de modelos de IA en SQL, Python, integraciones de APIs, Google Cloud y pipelines ETL.</li><li>Entregué feedback estructurado para reducir alucinaciones y mejorar la confiabilidad de los sistemas de IA.</li>',
    'exp2-role': 'Machine Learning Engineer',
    'exp2-parttime': '(Part-Time)',
    'exp2-date': 'Ene 2025 — Nov 2025',
    'exp2-bullets': '<li>Predije probabilidad de repago crediticio con modelos supervisados (DecisionTree, XGBoost, LightGBM), logrando ROC AUC > 0.75 en más de 350.000 transacciones.</li><li>Preprocesé y visualicé datos financieros a gran escala, mejorando el rendimiento del modelo y la calidad de datos para análisis de riesgo.</li><li>Desarrollé y desplegué un modelo de clasificación de imágenes de e-commerce usando CNNs en AWS con Docker, entregando predicciones vía API.</li>',
    // Education
    'edu-tag': '03. Formación',
    'edu-title': 'Estudios',
    'edu1-degree': 'Ingeniería en Sistemas',
    'edu1-institution': 'Universidad Tecnológica Nacional, Rosario',
    'edu1-description': 'Carrera de grado en Ingeniería en Sistemas de Información, con orientación en Machine Learning, Ciencia de Datos y desarrollo de software.',
    'edu2-degree': 'Machine Learning Engineer',
    'edu2-description': 'Formación intensiva en ML: modelos supervisados, deep learning y despliegue en producción con AWS y Docker.',
    // Projects
    'proj-tag': '04. Proyectos',
    'proj-title': 'Mis Proyectos',
    'proj1-title': 'Chatbot Universitario para Consultas Académicas',
    'proj1-description': 'Chatbot inteligente para responder preguntas frecuentes de estudiantes de Ingeniería en Sistemas. Integra OpenAI API con recuperación de información desde PDFs institucionales via FAISS y BM25.',
    'proj2-title': 'Sistema de Estacionamiento Inteligente',
    'proj2-description': 'Sistema con visión computacional para detectar espacios libres y ocupados en tiempo real. Incluye detección de patentes con OpenCV y CNNs, mapa de ocupación en vivo y gestión de pagos automatizada.',
    'proj3-title': 'CREDA — Detección de Riesgo Crediticio',
    'proj3-description': 'Detección de riesgo crediticio para clientes con probabilidad de default. Pipeline de ML con ensemble methods (XGBoost, LightGBM, CatBoost), visualización avanzada y despliegue con Docker y caché Redis.',
    'proj4-title': 'Análisis y Predicción de Bitcoin con Fractales',
    'proj4-description': 'Algoritmos de predicción basados en teoría de fractales usando EMA y herramientas estadísticas. Modelos data-driven con Python y Pandas, visualización avanzada de patrones con Matplotlib.',
    'proj5-title': 'Predicción para Campaña de Marketing — Bicicletas',
    'proj5-description': 'Modelo de ML para optimizar una campaña de email marketing segmentando compradores potenciales en tres categorías según probabilidad de compra. Materia: Minería de Datos.',
    'proj6-title': 'BG Electronics — E-Commerce en Java',
    'proj6-description': 'Plataforma de e-commerce de productos de computación desarrollada en Java con Bootstrap. Arquitectura MVC con gestión de inventario y catálogo de productos.',
    // Contact
    'contact-tag': '05. Contacto',
    'contact-title': 'Hablemos',
    'contact-lead': 'Estoy disponible para proyectos freelance, oportunidades laborales o simplemente para charlar sobre tecnología. ¡No dudes en escribirme!',
    'contact-label-name': 'Nombre',
    'contact-label-email': 'Email',
    'contact-label-subject': 'Asunto',
    'contact-label-message': 'Mensaje',
    'contact-ph-name': 'Tu nombre',
    'contact-ph-email': 'tu@email.com',
    'contact-ph-subject': '¿De qué querés hablar?',
    'contact-ph-message': 'Contame más sobre tu proyecto o consulta...',
    'contact-submit': 'Enviar mensaje',
    'contact-note': '* El formulario abre tu cliente de email predeterminado.',
    // Footer
    'footer-copy': 'Diseñado y desarrollado por <span class="accent">Santiago Botali</span> &mdash; 2025',
    // Mailto body
    'mailto-body': (name, email, message) => `Hola,\n\nMi nombre es ${name} y mi email es ${email}.\n\n${message}`,
    // Typed phrases
    'typed-phrases': ['Ingeniero en Sistemas', 'Machine Learning', 'Data Science', 'Visión Computacional', 'Automatización IA'],
  },
  en: {
    'page-title': 'Portfolio | Santiago Botali',
    // Nav
    'nav-about': 'About',
    'nav-experience': 'Experience',
    'nav-education': 'Education',
    'nav-projects': 'Projects',
    'nav-contact': 'Contact',
    // Hero
    'hero-greeting': "Hi, I'm",
    'hero-description': 'Systems Engineer specialized in Machine Learning, with experience in financial risk assessment, e-commerce analytics, and predictive modeling. Focused on real-world AI solutions.',
    'hero-btn-projects': 'View projects',
    'hero-btn-contact': 'Contact me',
    // About
    'about-tag': '01. About me',
    'about-title': 'Personal Info',
    'about-p1': 'Systems Engineer specialized in Machine Learning and AI systems, with experience in financial risk assessment, e-commerce analytics, and predictive modeling. Focused on the development and deployment of artificial intelligence solutions based on machine learning models, LLM-powered systems, and intelligent agents.',
    'about-p2': 'Hands-on experience designing RAG architectures, LLM orchestration workflows using tools such as LangChain and Claude Code, and integrating AI models into production environments. Strong background in data processing, feature engineering, and scalable AI system design.',
    'about-label-name': 'Name',
    'about-label-location': 'Location',
    'about-label-email': 'Email',
    'about-label-availability': 'Availability',
    'about-value-availability': 'Available',
    'cv-btn': 'Download CV',
    'cv-href': 'assets/CV_En.pdf',
    'skills-title': 'Technologies',
    // Experience
    'exp-tag': '02. Experience',
    'exp-title': 'Work History',
    'exp1-role': 'Data AI Trainer',
    'exp1-date': 'Apr 2025 — Present',
    'exp1-bullets': '<li>Collaborated on the development and refinement of Large Language Models (LLMs), focusing on technical workflows and data-driven evaluations.</li><li>Designed and curated high-quality datasets for prompt engineering, classification, and data transformation tasks.</li><li>Evaluated AI-generated outputs in domains including SQL, Python scripting, API integrations, Google Cloud workflows, and ETL pipelines.</li><li>Delivered structured feedback and corrections to reduce hallucinations and improve AI system reliability.</li>',
    'exp2-role': 'Machine Learning Engineer',
    'exp2-parttime': '(Part-Time)',
    'exp2-date': 'Jan 2025 — Nov 2025',
    'exp2-bullets': '<li>Predicted home credit repayment probability with supervised models (DecisionTree, XGBoost, LightGBM), achieving ROC AUC > 0.75 on 350,000+ transactions.</li><li>Preprocessed and visualized large-scale financial data, improving model performance and ensuring data quality for risk assessment.</li><li>Developed and deployed an e-commerce image classification model using CNNs on AWS with Docker, delivering predictions via an API-based web service.</li>',
    // Education
    'edu-tag': '03. Education',
    'edu-title': 'Studies',
    'edu1-degree': 'Systems Engineering',
    'edu1-institution': 'National Technological University, Rosario',
    'edu1-description': 'Undergraduate degree in Information Systems Engineering, with a focus on Machine Learning, Data Science, and software development.',
    'edu2-degree': 'Machine Learning Engineer',
    'edu2-description': 'Intensive ML training: supervised models, deep learning, and production deployment with AWS and Docker.',
    // Projects
    'proj-tag': '04. Projects',
    'proj-title': 'My Projects',
    'proj1-title': 'University Chatbot for Academic Inquiries',
    'proj1-description': 'Intelligent chatbot designed to answer FAQs for Systems Engineering students. Integrates the OpenAI API with an information retrieval system from institutional PDF documents via FAISS and BM25.',
    'proj2-title': 'Smart Parking System with Computer Vision',
    'proj2-description': 'Computer vision system to detect free and occupied parking spaces in real time. Features license plate recognition with OpenCV and CNNs, a live occupancy map, and automated payment management.',
    'proj3-title': 'CREDA — Credit Risk Detection',
    'proj3-description': 'Credit risk detection for clients with default probability. ML pipeline with ensemble methods (XGBoost, LightGBM, CatBoost), advanced visualization, and deployment with Docker and Redis cache.',
    'proj4-title': 'Bitcoin Analysis and Prediction via Fractals',
    'proj4-description': 'Prediction algorithms based on fractal theory using EMA and statistical tools. Data-driven models with Python and Pandas, and advanced pattern visualization with Matplotlib.',
    'proj5-title': 'ML Prediction for Bicycle Marketing Campaign',
    'proj5-description': 'ML model to optimize an email marketing campaign by segmenting potential buyers into three categories based on purchase probability. Course: Data Mining.',
    'proj6-title': 'BG Electronics — Java E-Commerce',
    'proj6-description': 'E-commerce platform for computer products built with Java and Bootstrap. MVC architecture with inventory management and product catalog.',
    // Contact
    'contact-tag': '05. Contact',
    'contact-title': "Let's Talk",
    'contact-lead': "I'm available for freelance projects, job opportunities, or just to chat about technology. Don't hesitate to reach out!",
    'contact-label-name': 'Name',
    'contact-label-email': 'Email',
    'contact-label-subject': 'Subject',
    'contact-label-message': 'Message',
    'contact-ph-name': 'Your name',
    'contact-ph-email': 'you@email.com',
    'contact-ph-subject': 'What do you want to talk about?',
    'contact-ph-message': 'Tell me more about your project or question...',
    'contact-submit': 'Send message',
    'contact-note': '* The form opens your default email client.',
    // Footer
    'footer-copy': 'Designed and developed by <span class="accent">Santiago Botali</span> &mdash; 2025',
    // Mailto body
    'mailto-body': (name, email, message) => `Hello,\n\nMy name is ${name} and my email is ${email}.\n\n${message}`,
    // Typed phrases
    'typed-phrases': ['Systems Engineer', 'Machine Learning', 'Data Science', 'Computer Vision', 'AI Automation'],
  }
};

/* ── Language state ─────────────────────────────────────────── */
let currentLang = localStorage.getItem('lang') || 'es';
let typingTimeout = null;

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  const T = translations[lang];

  document.documentElement.lang = lang;
  document.title = T['page-title'];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (T[key] !== undefined) el.textContent = T[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (T[key] !== undefined) el.innerHTML = T[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (T[key] !== undefined) el.placeholder = T[key];
  });

  const cvBtn = document.getElementById('cv-download-btn');
  if (cvBtn) cvBtn.href = T['cv-href'];

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Restart typed effect with new language phrases
  const newPhrases = T['typed-phrases'];
  phrases.length = 0;
  phrases.push(...newPhrases);
  phraseIndex = 0;
  charIndex = 0;
  isDeleting = false;
  clearTimeout(typingTimeout);
  if (typedEl) typedEl.textContent = '';
  typingTimeout = setTimeout(type, 300);
}

/* ── Navbar scroll effect ───────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ── Mobile hamburger ───────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ── Language switcher ──────────────────────────────────────── */
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

/* ── Reveal on scroll (IntersectionObserver) ────────────────── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const index = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ── Typing effect (hero) ───────────────────────────────────── */
const phrases = [...translations[currentLang]['typed-phrases']];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed');

function type() {
  if (!typedEl) return;

  const current = phrases[phraseIndex];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      typingTimeout = setTimeout(type, 2000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  typingTimeout = setTimeout(type, isDeleting ? 50 : 80);
}

typingTimeout = setTimeout(type, 500);

/* ── Active nav link on scroll ──────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

/* ── Carousel navigation ──────────────────────────────────────── */
const carouselTrack = document.getElementById('carousel-track');
const carouselPrev = document.getElementById('carousel-prev');
const carouselNext = document.getElementById('carousel-next');

if (carouselTrack && carouselPrev && carouselNext) {
  function getScrollAmount() {
    const card = carouselTrack.querySelector('.project-card');
    return card ? card.offsetWidth + 28 : 360;
  }

  function updateCarouselBtns() {
    carouselPrev.disabled = carouselTrack.scrollLeft <= 4;
    carouselNext.disabled =
      carouselTrack.scrollLeft + carouselTrack.clientWidth >= carouselTrack.scrollWidth - 4;
  }

  carouselPrev.addEventListener('click', () => {
    carouselTrack.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
  });
  carouselNext.addEventListener('click', () => {
    carouselTrack.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
  });

  carouselTrack.addEventListener('scroll', updateCarouselBtns, { passive: true });
  updateCarouselBtns();
}

/* ── EmailJS config ─────────────────────────────────────────── */
const EMAILJS_PUBLIC_KEY = 'Xa-t1998W9RDGk6b0';   // Account → API Keys
const EMAILJS_SERVICE_ID = 'service_3p8gtdr';   // Email Services → Service ID
const EMAILJS_TEMPLATE_ID = 'template_tz2ibdp';  // Email Templates → Template ID

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

/* ── Contact form → EmailJS ─────────────────────────────────── */
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formStatus = document.getElementById('form-status');

const STATUS = {
  es: {
    sending: 'Enviando…',
    success: '¡Mensaje enviado! Me pondré en contacto pronto.',
    error: 'Ocurrió un error. Por favor intentá de nuevo o escribime directamente.',
  },
  en: {
    sending: 'Sending…',
    success: 'Message sent! I\'ll get back to you soon.',
    error: 'Something went wrong. Please try again or email me directly.',
  }
};

function setStatus(type, lang) {
  const s = STATUS[lang] || STATUS.es;
  formStatus.textContent = s[type];
  formStatus.className = `form-status form-status--${type}`;
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const lang = currentLang;

  // Loading state
  submitBtn.disabled = true;
  const btnLabel = submitBtn.querySelector('.btn-label');
  const original = btnLabel.textContent;
  btnLabel.textContent = STATUS[lang].sending;
  setStatus('sending', lang);

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name: name,
    from_email: email,
    subject: subject,
    message: message,
  })
    .then(() => {
      setStatus('success', lang);
      contactForm.reset();
    })
    .catch(() => {
      setStatus('error', lang);
    })
    .finally(() => {
      submitBtn.disabled = false;
      btnLabel.textContent = original;
    });
});

/* ── Smooth reveal for hero elements on load ────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const heroEls = document.querySelectorAll(
    '.hero-greeting, .hero-name, .hero-title, .hero-description, .hero-cta, .hero-socials, .hero-image'
  );
  heroEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 100);
  });

  // Apply saved language on load
  setLanguage(currentLang);
});
