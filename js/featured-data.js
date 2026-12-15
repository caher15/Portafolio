window.FEATURED_PROJECTS = [
    {
        id: "sellers",
        filename: "sellers-system.pwa",
        title: "Sellers System: Route Sales PWA",
        role: "Lead Full Stack Developer",
        dates: "Sep 2026 – Dec 2026",
        status: "In production",
        highlights: [
            "8 bounded contexts (DDD)",
            "Offline-first PWA",
            "Bluetooth thermal printing",
            "More than 60 Swagger routes"
        ],
        summary: "I designed and developed, end to end, a route-sales and distributed-inventory system for Vidali, a food-products SMB whose sellers sell directly to stores from delivery vans. The system covers the whole daily cycle: stock assignment, dispatch authorization, sales on the route, customer registration, offline synchronization, and the end-of-day reconciliation of cash and inventory.",
        views: {
            desk: { src: "./assets/img/sellers/desk.png", alt: "Supervisor desktop" },
            card: { src: "./assets/img/sellers/2.png", alt: "Seller home" },
            mobile: [
                { src: "./assets/img/sellers/1.png", alt: "Seller login" },
                { src: "./assets/img/sellers/2.png", alt: "Seller home" }
            ]
        },
        impact: [
            {
                label: "Operational Digitalization",
                text: "Replaced a paper-based process for tracking sales, stock and customers with a centralized digital system, reducing recording errors across the daily route operation."
            },
            {
                label: "Merchandise & Cash Traceability",
                text: "Tracks every product from assignment through sale, return or leftover. Administrators can compare assigned stock, recorded sales, returns, physical leftovers and delivered cash at the close of each day."
            },
            {
                label: "Customer Data Preservation",
                text: "Built a structured customer registry with GPS coordinates, business type, location references and facade photos. This solved a real business problem: the client had lost customer data when a seller left the company, because that information only existed on paper."
            },
            {
                label: "Field Reliability",
                text: "Sellers can keep working with poor or no connectivity. Sales and new customers are stored on the device and synced to the server once the connection is restored."
            },
            {
                label: "Data-Driven Foundation",
                text: "Captures structured sales, route and audit data, laying a descriptive-analytics foundation for supervisor and admin reports that support pricing, route planning and business expansion decisions."
            }
        ],
        technical: [
            {
                label: "Domain-Driven Architecture",
                text: "Modeled the business domain with Domain-Driven Design and implemented it as a pragmatic DDD service layer in Django, with 8 bounded contexts (Identity, Dispatch, Sales, Catalog, Customers, Reconciliation, Tracking and Reporting). Business rules live in services, and views and serializers stay free of domain logic."
            },
            {
                label: "Backend & API Development",
                text: "Built a resource-oriented RESTful API with Django REST Framework, including a standardized JSON response envelope, custom domain exceptions and modular settings for development and production environments."
            },
            {
                label: "Role-Based Access Control",
                text: "Implemented permissions for four roles (Admin, Supervisor, DispatchManager and Seller), each with its own responsibilities in the dispatch, sales, auditing and reconciliation workflows."
            },
            {
                label: "Offline-First PWA",
                text: "Developed the seller-facing Progressive Web App with Service Workers and IndexedDB for local storage of sales and customers, with deferred synchronization to the server."
            },
            {
                label: "Hardware Integration",
                text: "Evaluated several portable thermal printers available in the Mexican market and the trade-offs between a PWA, Flutter and a hybrid approach. Implemented one-tap ESC/POS ticket printing over the Web Bluetooth API on a Goojprt PT-210 printer, with PDF ticket generation as a fallback."
            },
            {
                label: "Field Customer Registration",
                text: "Built an offline customer registration module that captures geolocation, location references and client-side compressed facade photos, with images hosted on Cloudinary."
            },
            {
                label: "Database Design",
                text: "Designed the PostgreSQL schema to support traceability of stock movements, sales, reconciliations and audit logs."
            },
            {
                label: "Spec-Driven Development with AI Agents",
                text: "Wrote and maintained a versioned technical specification (main-spec) and domain analysis documents. I used them to drive development with AI coding agents (Claude Code, Cursor) in incremental phases."
            },
            {
                label: "Infrastructure Planning",
                text: "Designed a containerized (Docker) deployment strategy, with Vercel serverless functions, Supabase PostgreSQL with connection pooling, and a custom subdomain on the client's existing domain."
            },
            {
                label: "Quality Assurance",
                text: "Documented the REST API in Swagger as YAML, with more than 60 routes, and used that spec to test the endpoints. Version control stayed on Git and GitHub."
            }
        ],
        leadership: [
            {
                label: "Full Ownership",
                text: "Owned the entire development lifecycle as the sole developer: requirements gathering, domain modeling, architecture, backend, frontend, hardware integration and deployment planning."
            },
            {
                label: "Client Collaboration",
                text: "Worked directly with the client to gather requirements and turn real operational problems into features, such as route management and customer registration. I delivered the system in incremental phases so I could show the client progress regularly and validate each phase."
            },
            {
                label: "Technical Decision-Making",
                text: "Documented architecture and technology decisions, such as PWA vs. native and thermal printing strategies, weighing cost, technical debt and hardware availability."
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
            "Django Templates",
            "PWA",
            "Service Workers",
            "IndexedDB",
            "Web Bluetooth API",
            "ESC/POS",
            "Cloudinary",
            "Domain-Driven Design",
            "REST APIs",
            "Swagger",
            "Docker",
            "Git",
            "GitHub"
        ]
    },
    {
        id: "podiatry",
        filename: "podiatry-system.exe",
        title: "Medical Podiatry System",
        role: "Lead Full Stack Developer & Scrum Master",
        dates: "Dec 2024 – Nov 2025",
        status: "In production",
        highlights: [
            "Scanner hardware integration",
            "5-person Scrum team",
            "2FA + cloud sync"
        ],
        summary: "Led the development of a medical podiatry system consisting of a production-level Windows desktop application and an integrated web platform.",
        image: "./assets/img/podo/5.png",
        impact: [
            {
                label: "Clinical Workflow Optimization",
                text: "Delivered a specialized digital tool that continues to support podiatrists in their daily clinical workflows, improving the efficiency of foot analysis and diagnostic assessment."
            },
            {
                label: "Measurement Precision",
                text: "Provided digital measurement and image analysis tools that support more consistent and precise clinical measurements."
            },
            {
                label: "Operational Efficiency",
                text: "Reduced the time required to perform clinical analysis compared to the previous software solution, streamlining the podiatrist's workflow."
            },
            {
                label: "Advanced Image Processing",
                text: "Expanded image analysis capabilities through additional image filters and processing tools, allowing practitioners to examine clinical images from different perspectives."
            },
            {
                label: "Data Security & Accessibility",
                text: "Improved the security and availability of clinical records through secure authentication, centralized data synchronization, and cloud-based image storage."
            }
        ],
        technical: [
            {
                label: "Desktop Architecture & Development",
                text: "Engineered the application core using Python (PyQt5), applying Clean Architecture and modular design patterns. Personally handled most of the desktop application implementation."
            },
            {
                label: "Hardware Integration",
                text: "Leveraged OpenCV and NumPy to integrate specialized scanning hardware, enabling image acquisition, processing, and precision measurement tools for medical diagnostics."
            },
            {
                label: "Web Platform Development",
                text: "Developed a complementary web platform using Node.js and the MVC architectural pattern, featuring shared user authentication, patient management, and access to medical images uploaded through the desktop application. The platform was integrated with the desktop system but was not ultimately released to production."
            },
            {
                label: "Cloud & API Synchronization",
                text: "Designed and implemented REST API integrations between desktop and web systems, enabling patient record synchronization and automated image retrieval through Cloudinary."
            },
            {
                label: "Infrastructure & Deployment",
                text: "Configured and managed a Linux-based VPS to host backend services and the MySQL database, supporting communication between the desktop application and web platform."
            },
            {
                label: "Security",
                text: "Implemented secure authentication with Two-Factor Authentication (2FA)."
            },
            {
                label: "Data Storage & Integrity",
                text: "Designed a hybrid storage system combining local storage, Cloudinary image hosting, and a VPS-hosted MySQL database for persistent clinical records and image metadata."
            },
            {
                label: "Quality Assurance",
                text: "Conducted API endpoint testing using Insomnia and maintained version control through Git/GitHub."
            }
        ],
        leadership: [
            {
                label: "Team Leadership",
                text: "Coordinated a five-person development team, taking responsibility for task distribution, progress tracking, and development coordination in a Scrum-based workflow."
            },
            {
                label: "Client Collaboration",
                text: "Participated in in-person meetings with the client to gather requirements, discuss technical solutions, validate functionality, and communicate project progress."
            },
            {
                label: "Full Stack Ownership",
                text: "Contributed across the entire development lifecycle, from desktop and web application development to backend APIs, database design, and server infrastructure."
            }
        ],
        technologies: [
            "Python",
            "PyQt5",
            "Node.js",
            "MVC",
            "Clean Architecture",
            "OpenCV",
            "NumPy",
            "MySQL",
            "REST APIs",
            "Cloudinary",
            "Linux",
            "VPS",
            "Git",
            "GitHub",
            "Insomnia"
        ]
    },
    {
        id: "vidali",
        filename: "vidali-inventory.php",
        title: "Vidali – Inventory & Production Management System",
        role: "Full Stack Developer",
        dates: "Aug 2024 – Sep 2026",
        status: "In production",
        highlights: [
            "Production order workflow",
            "Unit conversion engine",
            "Deployed on Hostinger"
        ],
        summary: "Designed and developed a web-based business management system to digitize and streamline inventory, raw material management, and production workflows for a gelatin manufacturing company.",
        image: "./assets/img/vidali/1.png",
        impact: [
            {
                label: "Inventory Management",
                text: "Centralized inventory operations, providing better visibility into product and raw material availability, supplier information, and minimum stock levels."
            },
            {
                label: "Production Workflow Optimization",
                text: "Implemented a structured order management workflow, allowing users to track production requests through authorization, production, and completion stages."
            },
            {
                label: "Operational Organization",
                text: "Digitized previously fragmented administrative processes, bringing product, ingredient, supplier, and customer information into a unified platform."
            },
            {
                label: "Data Consistency",
                text: "Implemented measurement unit conversion logic across different quantities and units (grams, kilograms, tons, milliliters, and liters), supporting consistent inventory operations."
            },
            {
                label: "Administrative Efficiency",
                text: "Integrated PDF document generation to facilitate the creation and management of business records."
            }
        ],
        technical: [
            {
                label: "Full Stack Development",
                text: "Designed and implemented application features using PHP, JavaScript, HTML, and CSS, developing both frontend interfaces and backend business logic."
            },
            {
                label: "Database Design & Management",
                text: "Designed and maintained a MySQL relational database to manage products, raw materials, suppliers, customers, inventory records, and production orders."
            },
            {
                label: "Inventory & Product Management",
                text: "Developed CRUD operations and relational data management for products, ingredients, suppliers, and customers, including product-to-ingredient associations."
            },
            {
                label: "Production Management",
                text: "Implemented order lifecycle management with status transitions, including Pending Authorization, In Production, and Completed."
            },
            {
                label: "Business Logic",
                text: "Developed inventory validation, minimum stock controls, and unit conversion mechanisms to support manufacturing operations."
            },
            {
                label: "Frontend Architecture",
                text: "Used Mustache templates to implement reusable interface components and maintain a modular frontend structure."
            },
            {
                label: "Deployment & Infrastructure",
                text: "Deployed and maintained the application on Hostinger hosting infrastructure, managing its MySQL database and production environment."
            }
        ],
        technologies: [
            "PHP",
            "MySQL",
            "JavaScript",
            "HTML5",
            "CSS3",
            "Mustache",
            "REST APIs",
            "Hostinger",
            "Git",
            "SFTP"
        ]
    }
];
