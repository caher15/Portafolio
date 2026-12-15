(function () {
    var STORAGE_KEY = "lang";
    var lang = "en";

    var copy = {
        en: {
            "lang.aria": "Traducir al español",
            "intro.phrase": "Thanks for visiting my portfolio. If you have any questions, email me at",
            "intro.hint": "Click to continue to the portfolio",
            "intro.label": "Introduction Christopher Hdez.",
            "nav.menu": "Menu",
            "nav.me": "Me",
            "nav.featured": "Featured",
            "nav.oracle": "Oracle",
            "nav.education": "Education",
            "nav.competitions": "Competitions",
            "nav.projects": "Projects",
            "nav.contact": "Contact Info",
            "nav.podiatry": "Podiatry Desk",
            "nav.wedding": "Wedding Landing",
            "nav.mobile": "Mobile App",
            "aria.menu": "Menu",
            "aria.email": "Email",
            "aria.linkedin": "Open LinkedIn",
            "aria.github": "Open GitHub",
            "aria.leetcode": "Open LeetCode",
            "aria.close": "Close",
            "aria.filter": "Filter timeline",
            "theme.light": "Switch to light mode",
            "theme.dark": "Switch to dark mode",
            "hero.kicker": "For Freelance Projects: ",
            "hero.role": "CS Engenering, Software Developer",
            "social.email": "Email",
            "social.redirect": "Click to redirect",
            "edu.bs": "B.S. in Computer Science Engineering",
            "edu.gpa": "GPA 90/100",
            "edu.intern": "Available for internship (2027 period)",
            "edu.expected": "Expected 2027",
            "edu.specialist": "Software Development Specialist",
            "edu.graduated": "Graduated via project",
            "edu.hours": "480 hours of IT service",
            "edu.award": "2nd place, Computing and IT, Expo INGE-TEC 2023",
            "edu.awardMore": "See more",
            "edu.awardLess": "See less",
            "filter.all": "All",
            "filter.leadership": "Leadership",
            "filter.competitions": "Competitions",
            "filter.projects": "Projects",
            "badge.leadership": "Leadership",
            "badge.competition": "Competition",
            "badge.project": "Project",
            "badge.featured": "Featured",
            "date.algo": "Nov 2026 – Present",
            "date.cpp": "Jun 2026 – Present",
            "date.aniei": "Oct 29–30, 2026",
            "date.aniei1": "Oct 29",
            "date.aniei2": "Oct 30",
            "date.innova": "Oct 16, 2026",
            "date.innova1": "Oct 16",
            "date.sellers": "Sep 2026 – Dec 2026",
            "date.vidali": "Aug 2024 – Sep 2026",
            "date.podo": "Dec 2024 – Nov 2025",
            "date.wedding": "Oct 2025",
            "date.mobile": "Jun 2024 – Jul 2024",
            "date.educa": "Jun 2023 – Mar 2024",
            "lead.algo.title": "Lead – Algorithms Club, UdeG CUTonalá",
            "lead.algo.body": "Founded and lead a student club focused on algorithms and competitive programming, preparing members for ICPC-style contests.",
            "lead.cpp.title": "Instructor & Lead – C++ Workshop, UdeG CUTonalá",
            "lead.cpp.body": "Design and teach a C++ workshop for 14 students, covering fundamentals, data structures and algorithms. Guide students step by step through LeetCode and Codeforces problems, from understanding to an optimized solution.",
            "comp.aniei.title": "ANIEI 2026 – CUCosta, Puerto Vallarta",
            "comp.aniei.1": "ICPC · XXI National Programming Contest ANIEI 2026",
            "comp.aniei.2": "Capture The Flag ANIEI 2026 by Cisco Networking Academy",
            "comp.innova.title": "INNOVA TECH 2026 – CUTonalá",
            "comp.innova.1": "Coding Challenge 2026 by HackerRank",
            "comp.innova.2": "Capture The Flag by Cisco Networking Academy",
            "proj.sellers.title": "Sellers System: Route Sales PWA",
            "proj.sellers.1": "Designed and developed a route sales and inventory system for Vidali. Sellers sell from delivery vans, and the app tracks merchandise and cash from dispatch through the end of the day.",
            "proj.sellers.2": "Built with Domain Driven Design and an offline first PWA. Sellers request stock, sell on the route, and reconcile inventory and cash at closing. New customers include GPS and photos in Cloudinary, and tickets print from Chrome on a Bluetooth thermal printer.",
            "proj.vidali.title": "Vidali Web",
            "proj.vidali.1": "Designed, developed, and currently maintain (2024–present) an inventory management system for an SMB, improving control of products and raw materials through process automation and reduced operational errors",
            "proj.vidali.2": "Built CRUD modules for suppliers, clients, and manufacturing orders (including product–ingredient relationships), enhancing traceability and production workflows. Integrated image management using Cloudinary and implemented an automatic unit conversion system (grams, kilograms, tons, milliliters, liters) to streamline daily operations.",
            "proj.podo.title": "Podiastric Desk App",
            "proj.podo.1": "Developed a Windows desktop application for a podiatry clinic, integrating specialized scanning hardware for real-time foot image capture and processing.",
            "proj.podo.2": "The system includes custom-built measurement tools tailored to the client’s clinical requirements, along with image filtering to enhance diagnostic analysis. Implemented a secure authentication system with two-factor verification, as well as patient management features to streamline clinical workflows. Integrated Cloudinary API for efficient image storage and management, and established connectivity with a custom-built web platform to synchronize and access data remotely and more.",
            "proj.wedding.title": "Wedding Landing",
            "proj.wedding.body": "Designed and delivered a custom wedding invitation landing page as a freelance project, ensuring all client requirements were fully met, including an interactive countdown timer, venue and ceremony location details, and an enhanced gift registry presentation. The solution improved clarity and accessibility of key event information, resulting in a smoother experience for guests and increased client satisfaction.",
            "proj.mobile.title": "Residential Mobile App",
            "proj.mobile.body": "Developed a mobile application prototype for a residential community, addressing client requirements such as payment management and amenities access. Delivered a functional beta version with user authentication and Firebase integration, enabling real-time data handling and validating the technical feasibility of the solution.",
            "proj.educa.title": "Educa",
            "proj.educa.body": "Developed a prototype of a Progressive Web App (PWA) to enhance the teaching–learning process at CETI for Digital Systems courses, centralizing course materials into a single accessible platform. Designed to improve student engagement and usability, the platform received positive feedback from users and was presented at the CETI graduation exhibition.",
            "proj.demo": "▶ Watch Demo",
            "chip.mvc": "MVC pattern",
            "chip.mvcTypo": "MVC patter",
            "chip.cloudinary": "Cloudinary API Integration",
            "chip.insomnia": "Insomnia for REST testing",
            "chip.2fa": "2FA Authentication",
            "chip.responsive": "Responsive Design",
            "chip.pwa": "PWA (Service Workers, IndexedDB)",
            "chip.bluetooth": "Web Bluetooth API (ESC/POS)",
            "chip.ddd": "Domain Driven Design",
            "chip.rest": "REST API",
            "footer.heading": "Contact",
            "footer.email": "Email:",
            "footer.location": "Location:",
            "footer.copy": "© 2026 Christopher Hernández. All rights reserved.",
            "toast.hover": "Click or hover the image ",
            "toast.tap": "Tap the image ",
            "featured.case": "View case study",
            "featured.impact": "Project Impact",
            "featured.technical": "Technical Contributions",
            "featured.leadership": "Leadership & Project Management",
            "page.title": "Portfolio"
        },
        es: {
            "lang.aria": "Switch to English",
            "intro.phrase": "Gracias por visitar mi portafolio. Si tienes dudas, escríbeme a",
            "intro.hint": "Clic para continuar al portafolio",
            "intro.label": "Introducción Christopher Hdez.",
            "nav.menu": "Menú",
            "nav.me": "Yo",
            "nav.featured": "Destacados",
            "nav.oracle": "Oracle",
            "nav.education": "Educación",
            "nav.competitions": "Competencias",
            "nav.projects": "Proyectos",
            "nav.contact": "Contacto",
            "nav.podiatry": "Podología",
            "nav.wedding": "Landing de boda",
            "nav.mobile": "App móvil",
            "aria.menu": "Menú",
            "aria.email": "Correo",
            "aria.linkedin": "Abrir LinkedIn",
            "aria.github": "Abrir GitHub",
            "aria.leetcode": "Abrir LeetCode",
            "aria.close": "Cerrar",
            "aria.filter": "Filtrar la línea de tiempo",
            "theme.light": "Cambiar a modo claro",
            "theme.dark": "Cambiar a modo oscuro",
            "hero.kicker": "Para proyectos freelance: ",
            "hero.role": "Ing. en Ciencias de la Computación, Desarrollador de software",
            "social.email": "Correo",
            "social.redirect": "Clic para redirigir",
            "edu.bs": "Ingeniería en Ciencias de la Computación",
            "edu.gpa": "Promedio 90/100",
            "edu.intern": "Disponible para prácticas (periodo 2027)",
            "edu.expected": "Previsto 2027",
            "edu.specialist": "Especialidad en Desarrollo de Software",
            "edu.graduated": "Titulado por proyecto",
            "edu.hours": "480 horas de servicio de TI",
            "edu.award": "2.º lugar, Computación e Informática, Expo INGE-TEC 2023",
            "edu.awardMore": "Ver más",
            "edu.awardLess": "Ver menos",
            "filter.all": "Todo",
            "filter.leadership": "Liderazgo",
            "filter.competitions": "Competencias",
            "filter.projects": "Proyectos",
            "badge.leadership": "Liderazgo",
            "badge.competition": "Competencia",
            "badge.project": "Proyecto",
            "badge.featured": "Destacado",
            "date.algo": "Nov 2026 – Actualidad",
            "date.cpp": "Jun 2026 – Actualidad",
            "date.aniei": "29–30 oct 2026",
            "date.aniei1": "29 oct",
            "date.aniei2": "30 oct",
            "date.innova": "16 oct 2026",
            "date.innova1": "16 oct",
            "date.sellers": "Sep 2026 – Dic 2026",
            "date.vidali": "Ago 2024 – Sep 2026",
            "date.podo": "Dic 2024 – Nov 2025",
            "date.wedding": "Oct 2025",
            "date.mobile": "Jun 2024 – Jul 2024",
            "date.educa": "Jun 2023 – Mar 2024",
            "lead.algo.title": "Líder – Club de Algoritmos, UdeG CUTonalá",
            "lead.algo.body": "Fundé y dirijo un club estudiantil de algoritmos y programación competitiva, para preparar a los miembros en concursos estilo ICPC.",
            "lead.cpp.title": "Instructor y líder – Taller de C++, UdeG CUTonalá",
            "lead.cpp.body": "Diseño e imparto un taller de C++ para 14 estudiantes, con fundamentos, estructuras de datos y algoritmos. Guío a los estudiantes paso a paso en problemas de LeetCode y Codeforces, desde la comprensión hasta una solución optimizada.",
            "comp.aniei.title": "ANIEI 2026 – CUCosta, Puerto Vallarta",
            "comp.aniei.1": "ICPC · XXI Concurso Nacional de Programación ANIEI 2026",
            "comp.aniei.2": "Capture The Flag ANIEI 2026 por Cisco Networking Academy",
            "comp.innova.title": "INNOVA TECH 2026 – CUTonalá",
            "comp.innova.1": "Coding Challenge 2026 por HackerRank",
            "comp.innova.2": "Capture The Flag por Cisco Networking Academy",
            "proj.sellers.title": "Sellers System: PWA de ventas en ruta",
            "proj.sellers.1": "Diseñé y desarrollé un sistema de ventas en ruta e inventario para Vidali. Los vendedores venden desde camionetas de reparto, y la app lleva la mercancía y el efectivo desde la salida hasta el cierre del día.",
            "proj.sellers.2": "Hecho con diseño orientado al dominio y una PWA que funciona sin conexión. Los vendedores piden mercancía, venden en la ruta y concilian inventario y efectivo al cierre. Los clientes nuevos incluyen GPS y fotos en Cloudinary, y los tickets se imprimen desde Chrome en una impresora térmica Bluetooth.",
            "proj.vidali.title": "Vidali Web",
            "proj.vidali.1": "Diseñé, desarrollé y mantengo (2024–actualidad) un sistema de inventario para una pyme, con mejor control de productos y materias primas gracias a la automatización de procesos y menos errores operativos",
            "proj.vidali.2": "Construí módulos CRUD de proveedores, clientes y órdenes de fabricación (incluida la relación producto–ingrediente), con mejor trazabilidad y flujos de producción. Integré la gestión de imágenes con Cloudinary y un sistema automático de conversión de unidades (gramos, kilogramos, toneladas, mililitros, litros) para agilizar la operación diaria.",
            "proj.podo.title": "App de escritorio de podología",
            "proj.podo.1": "Desarrollé una aplicación de escritorio para Windows para una clínica de podología, integrando hardware de escaneo especializado para capturar y procesar imágenes del pie en tiempo real.",
            "proj.podo.2": "El sistema incluye herramientas de medición hechas a la medida de los requisitos clínicos del cliente, además de filtros de imagen para mejorar el análisis diagnóstico. Implementé autenticación segura con verificación en dos pasos y gestión de pacientes para ordenar el trabajo clínico. Integré la API de Cloudinary para almacenar y gestionar imágenes, y conecté una plataforma web propia para sincronizar y consultar los datos de forma remota, entre otras funciones.",
            "proj.wedding.title": "Landing de boda",
            "proj.wedding.body": "Diseñé y entregué una landing de invitación de boda como proyecto freelance, cubriendo todos los requisitos del cliente: cuenta regresiva interactiva, datos del lugar y la ceremonia, y una presentación más clara de la mesa de regalos. La solución hizo más clara y accesible la información del evento, con una mejor experiencia para los invitados y mayor satisfacción del cliente.",
            "proj.mobile.title": "App móvil residencial",
            "proj.mobile.body": "Desarrollé un prototipo de aplicación móvil para un fraccionamiento, cubriendo requisitos del cliente como gestión de pagos y acceso a amenidades. Entregué una beta funcional con autenticación de usuarios e integración con Firebase, para manejar datos en tiempo real y validar la viabilidad técnica de la solución.",
            "proj.educa.title": "Educa",
            "proj.educa.body": "Desarrollé un prototipo de aplicación web progresiva (PWA) para mejorar el proceso de enseñanza-aprendizaje en CETI en las materias de Sistemas Digitales, concentrando el material del curso en una sola plataforma accesible. Busqué mejorar la participación y la usabilidad; la plataforma recibió comentarios positivos y se presentó en la exposición de graduación de CETI.",
            "proj.demo": "▶ Ver demo",
            "chip.mvc": "Patrón MVC",
            "chip.mvcTypo": "Patrón MVC",
            "chip.cloudinary": "Integración con la API de Cloudinary",
            "chip.insomnia": "Insomnia para pruebas REST",
            "chip.2fa": "Autenticación 2FA",
            "chip.responsive": "Diseño adaptable",
            "chip.pwa": "PWA (Service Workers, IndexedDB)",
            "chip.bluetooth": "API Web Bluetooth (ESC/POS)",
            "chip.ddd": "Diseño orientado al dominio",
            "chip.rest": "API REST",
            "footer.heading": "Contacto",
            "footer.email": "Correo:",
            "footer.location": "Ubicación:",
            "footer.copy": "© 2026 Christopher Hernández. Todos los derechos reservados.",
            "toast.hover": "Haz clic o pasa el cursor sobre la imagen ",
            "toast.tap": "Toca la imagen ",
            "featured.case": "Ver caso de estudio",
            "featured.impact": "Impacto del proyecto",
            "featured.technical": "Aportes técnicos",
            "featured.leadership": "Liderazgo y gestión del proyecto",
            "page.title": "Portafolio"
        }
    };

    var titles = {
        en: {
            featured: ["Featured", "Projects"],
            oracle: ["Oracle"],
            education: ["Education"],
            projects: ["Projects"]
        },
        es: {
            featured: ["Proyectos", "Destacados"],
            oracle: ["Oracle"],
            education: ["Educación"],
            projects: ["Proyectos"]
        }
    };

    function readStored() {
        try {
            var stored = localStorage.getItem(STORAGE_KEY);
            if (stored === "en" || stored === "es") return stored;
        } catch (error) {}
        return "en";
    }

    function t(key) {
        var table = copy[lang] || copy.en;
        if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
        return copy.en[key] || "";
    }

    function fillTitle(node, words) {
        var featured = node.getAttribute("data-i18n-title") === "featured";
        var delay = 0;
        node.textContent = "";
        words.forEach(function (word) {
            var parent = node;
            if (featured) {
                parent = document.createElement("span");
                parent.className = "featured__word";
                node.appendChild(parent);
            }
            word.split("").forEach(function (ch) {
                var span = document.createElement("span");
                span.textContent = ch;
                span.style.animationDelay = (0.1 + delay * 0.1).toFixed(1) + "s";
                parent.appendChild(span);
                delay += 1;
            });
        });
        node.setAttribute("aria-label", words.join(" "));
    }

    function applyTitles(force) {
        document.querySelectorAll("[data-i18n-title]").forEach(function (node) {
            var id = node.getAttribute("data-i18n-title");
            var words = (titles[lang] && titles[lang][id]) || (titles.en[id]);
            if (!words) return;
            if (!force && lang === "en" && !node.getAttribute("data-i18n-built")) return;
            fillTitle(node, words);
            node.setAttribute("data-i18n-built", "1");
        });
    }

    function apply() {
        document.documentElement.lang = lang === "es" ? "es" : "en";
        document.title = t("page.title");
        document.querySelectorAll("[data-i18n]").forEach(function (node) {
            node.textContent = t(node.getAttribute("data-i18n"));
        });
        document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
            node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria")));
        });
        applyTitles(false);
        var toggle = document.getElementById("lang-toggle");
        if (toggle) {
            toggle.textContent = lang === "es" ? "EN" : "ES";
            toggle.setAttribute("aria-pressed", lang === "es" ? "true" : "false");
            toggle.setAttribute("aria-label", t("lang.aria"));
        }
    }

    function setLang(next) {
        if (next !== "en" && next !== "es") return;
        lang = next;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (error) {}
        apply();
        document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
    }

    lang = readStored();
    apply();

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
        toggle.addEventListener("click", function () {
            setLang(lang === "es" ? "en" : "es");
        });
    }

    window.I18N = {
        lang: function () { return lang; },
        t: t,
        setLang: setLang
    };
})();
