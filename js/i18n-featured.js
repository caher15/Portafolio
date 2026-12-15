window.FEATURED_ES = {
    sellers: {
        title: "Sellers System: PWA de ventas en ruta",
        role: "Desarrollador full stack líder",
        dates: "Sep 2026 – Dic 2026",
        status: "En producción",
        highlights: [
            "8 contextos acotados (DDD)",
            "PWA que funciona sin conexión",
            "Impresión térmica por Bluetooth",
            "Más de 60 rutas en Swagger"
        ],
        views: {
            desk: { src: "./assets/img/sellers/desk.png", alt: "Escritorio del supervisor" },
            card: { src: "./assets/img/sellers/2.png", alt: "Inicio del vendedor" },
            mobile: [
                { src: "./assets/img/sellers/1.png", alt: "Inicio de sesión del vendedor" },
                { src: "./assets/img/sellers/2.png", alt: "Inicio del vendedor" }
            ]
        },
        summary: "Diseñé y desarrollé de inicio a fin un sistema de ventas en ruta e inventario distribuido para Vidali, una pyme de alimentos cuyos vendedores venden directamente en tiendas desde camionetas de reparto. El sistema cubre todo el ciclo del día: asignación de mercancía, autorización de salida, ventas en ruta, registro de clientes, sincronización sin conexión y el cierre del día de efectivo e inventario.",
        impact: [
            {
                label: "Digitalización operativa",
                text: "Reemplacé un proceso en papel para registrar ventas, mercancía y clientes por un sistema digital centralizado, con menos errores de captura en la operación diaria de la ruta."
            },
            {
                label: "Trazabilidad de mercancía y efectivo",
                text: "Sigue cada producto desde la asignación hasta la venta, la devolución o el sobrante. Quien administra puede comparar la mercancía asignada, las ventas registradas, las devoluciones, los sobrantes físicos y el efectivo entregado al cierre de cada día."
            },
            {
                label: "Conservación de datos de clientes",
                text: "Armé un registro de clientes con coordenadas GPS, tipo de negocio, referencias del lugar y fotos de la fachada. Resolvió un problema real: el cliente perdía los datos cuando un vendedor se iba, porque esa información solo existía en papel."
            },
            {
                label: "Confiabilidad en campo",
                text: "Los vendedores pueden seguir trabajando con poca o ninguna conexión. Las ventas y los clientes nuevos se guardan en el dispositivo y se sincronizan con el servidor cuando vuelve la conexión."
            },
            {
                label: "Base para decidir con datos",
                text: "Captura ventas, rutas y auditorías de forma estructurada, y deja una base de analítica descriptiva para reportes de supervisión y administración que apoyan precios, planeación de rutas y decisiones de expansión."
            }
        ],
        technical: [
            {
                label: "Arquitectura orientada al dominio",
                text: "Modelé el dominio del negocio con diseño orientado al dominio y lo implementé como una capa de servicios DDD pragmática en Django, con 8 contextos acotados (Identidad, Despacho, Ventas, Catálogo, Clientes, Conciliación, Seguimiento y Reportes). Las reglas de negocio viven en los servicios, y las vistas y los serializadores no contienen lógica de dominio."
            },
            {
                label: "Backend y desarrollo de API",
                text: "Construí una API REST orientada a recursos con Django REST Framework, con un sobre de respuesta JSON estandarizado, excepciones de dominio propias y configuración modular para desarrollo y producción."
            },
            {
                label: "Control de acceso por roles",
                text: "Implementé permisos para cuatro roles (Admin, Supervisor, DispatchManager y Seller), cada uno con sus responsabilidades en los flujos de despacho, ventas, auditoría y conciliación."
            },
            {
                label: "PWA que funciona sin conexión",
                text: "Desarrollé la aplicación web progresiva del vendedor con Service Workers e IndexedDB para guardar ventas y clientes en el dispositivo, y sincronizarlos después con el servidor."
            },
            {
                label: "Integración de hardware",
                text: "Evalué varias impresoras térmicas portátiles disponibles en México y las diferencias entre una PWA, Flutter y un enfoque híbrido. Implementé la impresión de tickets ESC/POS con un toque por la API Web Bluetooth en una Goojprt PT-210, con generación de ticket en PDF como respaldo."
            },
            {
                label: "Registro de clientes en campo",
                text: "Construí un módulo de registro de clientes sin conexión que captura geolocalización, referencias del lugar y fotos de fachada comprimidas en el cliente, con las imágenes alojadas en Cloudinary."
            },
            {
                label: "Diseño de base de datos",
                text: "Diseñé el esquema de PostgreSQL para soportar la trazabilidad de movimientos de mercancía, ventas, conciliaciones y bitácoras de auditoría."
            },
            {
                label: "Desarrollo guiado por especificación con agentes de IA",
                text: "Escribí y mantuve una especificación técnica versionada (main-spec) y documentos de análisis del dominio. Los usé para dirigir el desarrollo con agentes de programación (Claude Code, Cursor) por fases incrementales."
            },
            {
                label: "Planeación de infraestructura",
                text: "Diseñé una estrategia de despliegue en contenedores (Docker), con funciones serverless de Vercel, PostgreSQL de Supabase con connection pooling y un subdominio en el dominio que el cliente ya tenía."
            },
            {
                label: "Aseguramiento de calidad",
                text: "Documenté la API REST en Swagger como YAML, con más de 60 rutas, y usé esa especificación para probar los endpoints. El control de versiones quedó en Git y GitHub."
            }
        ],
        leadership: [
            {
                label: "Responsabilidad completa",
                text: "Llevé todo el ciclo de desarrollo como único desarrollador: levantamiento de requisitos, modelado del dominio, arquitectura, backend, frontend, integración de hardware y planeación del despliegue."
            },
            {
                label: "Trabajo con el cliente",
                text: "Trabajé directo con el cliente para levantar requisitos y convertir problemas reales de operación en funciones, como la gestión de rutas y el registro de clientes. Entregué el sistema por fases para mostrar avances y validar cada una."
            },
            {
                label: "Decisiones técnicas",
                text: "Documenté decisiones de arquitectura y tecnología, como PWA frente a nativo y las estrategias de impresión térmica, pesando costo, deuda técnica y disponibilidad de hardware."
            }
        ],
        technologies: [
            "Python",
            "Django",
            "Django REST Framework",
            "PostgreSQL",
            "HTML",
            "CSS",
            "JavaScript",
            "Plantillas de Django",
            "PWA",
            "Service Workers",
            "IndexedDB",
            "API Web Bluetooth",
            "ESC/POS",
            "Cloudinary",
            "Diseño orientado al dominio",
            "APIs REST",
            "Swagger",
            "Docker",
            "Git",
            "GitHub"
        ]
    },
    podiatry: {
        title: "Sistema médico de podología",
        role: "Desarrollador full stack líder y Scrum Master",
        dates: "Dic 2024 – Nov 2025",
        status: "En producción",
        highlights: [
            "Integración con hardware de escaneo",
            "Equipo Scrum de 5 personas",
            "2FA y sincronización en la nube"
        ],
        summary: "Lideré el desarrollo de un sistema médico de podología formado por una aplicación de escritorio para Windows, en producción, y una plataforma web integrada.",
        impact: [
            {
                label: "Optimización del flujo clínico",
                text: "Entregué una herramienta digital especializada que sigue apoyando a los podólogos en su trabajo diario, con un análisis del pie y una valoración diagnóstica más ágiles."
            },
            {
                label: "Precisión de las mediciones",
                text: "Ofrecí herramientas digitales de medición y análisis de imagen que ayudan a tomar medidas clínicas más consistentes y precisas."
            },
            {
                label: "Eficiencia operativa",
                text: "Reduje el tiempo del análisis clínico respecto al software anterior y simplifiqué el flujo de trabajo del podólogo."
            },
            {
                label: "Procesamiento avanzado de imagen",
                text: "Amplié el análisis de imagen con filtros y herramientas de procesamiento adicionales, para que el especialista revise las imágenes clínicas desde distintos ángulos."
            },
            {
                label: "Seguridad y acceso a los datos",
                text: "Mejoré la seguridad y la disponibilidad de los expedientes con autenticación segura, sincronización centralizada y almacenamiento de imágenes en la nube."
            }
        ],
        technical: [
            {
                label: "Arquitectura y desarrollo de escritorio",
                text: "Construí el núcleo de la aplicación con Python (PyQt5), aplicando arquitectura limpia y diseño modular. Me encargué de la mayor parte de la implementación de escritorio."
            },
            {
                label: "Integración de hardware",
                text: "Usé OpenCV y NumPy para integrar el hardware de escaneo especializado, con captura de imagen, procesamiento y herramientas de medición precisa para el diagnóstico."
            },
            {
                label: "Desarrollo de la plataforma web",
                text: "Desarrollé una plataforma web complementaria con Node.js y el patrón MVC, con autenticación compartida, gestión de pacientes y acceso a las imágenes médicas subidas desde la aplicación de escritorio. La plataforma se integró con el sistema de escritorio, pero no llegó a publicarse en producción."
            },
            {
                label: "Sincronización en la nube y API",
                text: "Diseñé e implementé integraciones REST entre el escritorio y la web, para sincronizar expedientes y recuperar imágenes de forma automática a través de Cloudinary."
            },
            {
                label: "Infraestructura y despliegue",
                text: "Configuré y administré un VPS con Linux para hospedar los servicios de backend y la base MySQL, y así comunicar la aplicación de escritorio con la plataforma web."
            },
            {
                label: "Seguridad",
                text: "Implementé autenticación segura con verificación en dos pasos (2FA)."
            },
            {
                label: "Almacenamiento e integridad de datos",
                text: "Diseñé un almacenamiento híbrido que combina disco local, imágenes en Cloudinary y una base MySQL en el VPS para los expedientes clínicos y los metadatos de las imágenes."
            },
            {
                label: "Aseguramiento de calidad",
                text: "Probé los endpoints de la API con Insomnia y llevé el control de versiones con Git y GitHub."
            }
        ],
        leadership: [
            {
                label: "Liderazgo del equipo",
                text: "Coordiné un equipo de cinco personas: repartí el trabajo, di seguimiento al avance y organicé el desarrollo con un flujo de Scrum."
            },
            {
                label: "Trabajo con el cliente",
                text: "Participé en reuniones presenciales con el cliente para levantar requisitos, discutir soluciones técnicas, validar el funcionamiento y comunicar el avance del proyecto."
            },
            {
                label: "Responsabilidad full stack",
                text: "Participé en todo el ciclo, desde las aplicaciones de escritorio y web hasta las APIs, el diseño de la base de datos y la infraestructura del servidor."
            }
        ],
        technologies: [
            "Python",
            "PyQt5",
            "Node.js",
            "MVC",
            "Arquitectura limpia",
            "OpenCV",
            "NumPy",
            "MySQL",
            "APIs REST",
            "Cloudinary",
            "Linux",
            "VPS",
            "Git",
            "GitHub",
            "Insomnia"
        ]
    },
    vidali: {
        title: "Vidali – Sistema de inventario y producción",
        role: "Desarrollador full stack",
        dates: "Ago 2024 – Sep 2026",
        status: "En producción",
        highlights: [
            "Flujo de órdenes de producción",
            "Motor de conversión de unidades",
            "Desplegado en Hostinger"
        ],
        summary: "Diseñé y desarrollé un sistema web de gestión para digitalizar y ordenar el inventario, las materias primas y la producción de una empresa que fabrica grenetina.",
        impact: [
            {
                label: "Gestión de inventario",
                text: "Centralicé la operación del inventario, con mejor visibilidad de productos y materias primas, datos de proveedores y niveles mínimos de existencia."
            },
            {
                label: "Optimización del flujo de producción",
                text: "Implementé un flujo estructurado de órdenes para seguir las solicitudes de producción desde la autorización hasta la fabricación y el cierre."
            },
            {
                label: "Orden operativo",
                text: "Digitalicé procesos administrativos que estaban dispersos y reuní productos, ingredientes, proveedores y clientes en una sola plataforma."
            },
            {
                label: "Consistencia de los datos",
                text: "Implementé la conversión de unidades entre cantidades y medidas distintas (gramos, kilogramos, toneladas, mililitros y litros) para que el inventario se maneje de forma consistente."
            },
            {
                label: "Eficiencia administrativa",
                text: "Integré la generación de documentos PDF para facilitar la creación y el manejo de los registros del negocio."
            }
        ],
        technical: [
            {
                label: "Desarrollo full stack",
                text: "Diseñé e implementé las funciones de la aplicación con PHP, JavaScript, HTML y CSS, tanto la interfaz como la lógica de negocio del backend."
            },
            {
                label: "Diseño y gestión de la base de datos",
                text: "Diseñé y mantuve una base relacional en MySQL para productos, materias primas, proveedores, clientes, registros de inventario y órdenes de producción."
            },
            {
                label: "Gestión de inventario y productos",
                text: "Desarrollé operaciones CRUD y el manejo de relaciones para productos, ingredientes, proveedores y clientes, incluidas las asociaciones entre producto e ingrediente."
            },
            {
                label: "Gestión de producción",
                text: "Implementé el ciclo de vida de las órdenes, con cambios de estado: pendiente de autorización, en producción y completada."
            },
            {
                label: "Lógica de negocio",
                text: "Desarrollé la validación de inventario, los controles de existencia mínima y la conversión de unidades para la operación de manufactura."
            },
            {
                label: "Arquitectura del frontend",
                text: "Usé plantillas Mustache para componentes reutilizables y una estructura de interfaz modular."
            },
            {
                label: "Despliegue e infraestructura",
                text: "Desplegué y mantuve la aplicación en Hostinger, administrando su base MySQL y el entorno de producción."
            }
        ],
        technologies: [
            "PHP",
            "MySQL",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Mustache",
            "APIs REST",
            "Hostinger",
            "Git",
            "SFTP"
        ]
    }
};
