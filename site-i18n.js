/* One locale service for static content, supplied components and live UI updates. */
(() => {
 'use strict';
 const focusPairs=[["Universo LogicPod", "LogicPod universe"], ["UNIVERSO LOGICPOD", "LOGICPOD UNIVERSE"], ["Ver animación", "View animation"], ["Animación en reproducción…", "Animation playing…"], ["Animación completada", "Animation complete"], ["Desplázate para ver la animación", "Scroll to see the animation"], ["Animación de LogicPod en reproducción. A continuación verás los productos.", "LogicPod animation playing. Products are next."],["Integrando", "Integrating"], ["todos los sistemas.", "all systems."], ["Flujo operativo", "Operational workflow"], ["Flujo de LogicPod en reproducción. A continuación verás los productos.", "LogicPod workflow playing. Products are next."], ["Soluciones", "Solutions"], ["Nuestra compañía", "Our company"], ["Volver a soluciones", "Back to solutions"], ["Historia", "Our story"], ["Propósito", "Purpose"], ["Cómo trabajamos", "How we work"], ["Valores", "Values"], ["Secciones de la compañía", "Company sections"]].map(([es,en])=>({es,en}));
 const receiptPairs=[["Tu solicitud fue recibida. Te enviamos una confirmación por correo.","Your request has been received. We sent you a confirmation email."],["Tu solicitud fue recibida, pero no pudimos enviar el correo de confirmación. No necesitas enviarla de nuevo.","Your request has been received, but we could not send the confirmation email. You do not need to submit it again."]].map(([es,en])=>({es,en}));
 const transportPairs=[["No pudimos confirmar el envío. Revisa tu correo antes de reintentar; conservamos tus datos.","We could not confirm delivery. Check your email before trying again; your details remain in the form."]].map(([es,en])=>({es,en}));
 const addedPairs=[["Casa de software.", "Software house."], ["Agendar una demo", "Book a demo"], ["Agenda", "Book"], ["una demo.", "a demo."], ["Cuéntanos sobre tu operación para que el equipo pueda responder a tu solicitud.", "Tell us about your operation so the team can respond to your request."], ["También puedes escribirnos a", "You can also email us at"], ["Solicitar una demo", "Request a demo"], ["Enviar solicitud", "Send request"], ["Consultar diagnóstico", "Request an assessment"], ["Consultar producto", "Ask about a product"], ["Solicitud", "Request"]].map(([es,en])=>({es,en}));
 const pairs=[["Nombre", "Name"], ["Correo laboral", "Work email address"], ["Empresa", "Company name"], ["Pedidos mensuales", "Monthly order volume"], ["Enviando solicitud…", "Sending request…"], ["Tu solicitud fue enviada. El equipo de LogicPod revisará la información para responder.", "Your request has been submitted. The LogicPod team will review the information and respond."], ["No se pudo enviar la solicitud. Conservamos tus datos en el formulario para que puedas intentarlo de nuevo.", "Your request could not be sent. Your details remain in the form so you can try again."], ["El envío todavía no está habilitado. Puedes escribirnos a info@logicpod.ca.", "Submissions are not enabled yet. You can email us at info@logicpod.ca."], ["Se alcanzó el límite de intentos. Espera unos minutos antes de volver a enviar.", "The attempt limit was reached. Wait a few minutes before submitting again."], ["Espera unos segundos antes de enviar la solicitud.", "Please wait a few seconds before submitting."]].concat([["Consultar disponibilidad", "Check availability"], ["Canales y", "Channels and"], ["Conocer producto", "Explore product"], ["Volver al inicio", "Back to home"], ["Ver todas las plataformas", "View all solutions"]].concat([["Inicio", "Home"], ["Nosotros", "About us"], ["Nuestro equipo", "Our people"], ["Soluciones", "Our solutions"], ["QUIÉNES SOMOS", "WHO WE ARE"], ["La operación inspira.", "Operations inspire."], ["El software conecta.", "Software connects."], ["Somos LogicPod, una casa de software especializada en operaciones logísticas.", "We are LogicPod, a software house specialized in logistics operations."], ["Existimos para transformar la forma en que las empresas viven la logística. Nuestra experiencia operacional guía el desarrollo de productos propios, integraciones y soluciones a medida.", "We exist to transform the way companies experience logistics. Our operational experience guides the development of proprietary products, integrations and custom solutions."], ["Conoce nuestra compañía", "Meet our company"], ["Una casa de software especializada en operaciones logísticas. Productos propios, integración de sistemas y desarrollo a medida.", "A software house specialized in logistics operations. Proprietary products, system integration and custom development."], ["Conoce LogicPod", "About LogicPod"], ["Explora nuestras soluciones", "Explore our solutions"], ["Equipo de LogicPod trabajando en un espacio compartido.", "LogicPod team working in a shared space."], ["Colaboración del equipo de LogicPod frente a un computador.", "LogicPod teammates collaborating at a computer."], ["CÓMO TRABAJAMOS", "HOW WE WORK"], ["Construimos para problemas reales.", "We build for real customer problems."], ["Comprender la operación", "Understand the operation"], ["Escuchamos a quienes ejecutan los procesos y revisamos los sistemas, los datos y las restricciones de cada operación.", "We listen to the people running the processes and review the systems, data and constraints of each operation."], ["Desarrollar con contexto", "Build with context"], ["Definimos el alcance a partir de necesidades reales. Configuramos, integramos y desarrollamos con criterios técnicos y operativos compartidos.", "We define scope around real needs. We configure, integrate and develop using shared technical and operational criteria."], ["Asumir responsabilidad", "Take ownership"], ["Nos involucramos en lo que construimos y comunicamos con claridad las decisiones, los compromisos y los límites del alcance.", "We take ownership of what we build and communicate decisions, commitments and scope boundaries clearly."], ["NUESTROS VALORES", "OUR VALUES"], ["Principios que guían", "Principles that guide"], ["cada decisión.", "every decision."], ["Innovación", "Innovation"], ["Innovar para simplificar.", "Innovate to simplify."], ["Cuestionamos cómo se hacen las cosas y transformamos desafíos logísticos complejos en tecnología inteligente, simple y escalable.", "We challenge the way things are done, transforming complex logistics challenges into intelligent, simple and scalable technology."], ["Integridad", "Integrity"], ["Construir con integridad.", "Build with integrity."], ["Hacemos lo correcto, construimos con honestidad y respeto, y ganamos confianza con la calidad de nuestras decisiones, tecnología y relaciones.", "We do what is right, build with honesty and respect, and earn trust through the quality of our decisions, technology and relationships."], ["Responsabilidad", "Responsibility"], ["Asumir lo que construimos.", "Own what we build."], ["Asumimos nuestras decisiones, nuestra tecnología, nuestros compromisos y su impacto en clientes, equipo e industria.", "We take ownership of our decisions, our technology, our commitments and their impact on our customers, our team and the industry."], ["Transparencia", "Transparency"], ["Comunicar abiertamente.", "Communicate openly."], ["Nos comunicamos de forma abierta, clara y honesta para crear alineación, confianza y mejores decisiones entre equipos, productos y clientes.", "We communicate openly, clearly and honestly, creating alignment, trust and better decisions across our teams, products and customer relationships."], ["NUESTRO EQUIPO", "OUR PEOPLE"], ["Las personas detrás", "The people behind"], ["de la tecnología.", "the technology."], ["Desarrollo, colaboración técnica y conversaciones sobre la operación. Así se construyen nuestros productos, entre personas.", "Development, technical collaboration and conversations about operations. Our products are built through people working together."], ["Una jornada de trabajo compartido del equipo.", "A shared working day with the team."], ["Integrante del equipo durante una reunión de LogicPod.", "A teammate during a LogicPod meeting."], ["El equipo de LogicPod en una reunión híbrida.", "The LogicPod team in a hybrid meeting."], ["Conversación entre colegas en un espacio de encuentro.", "Colleagues talking in a shared meeting space."], ["Grabación de una conversación con integrantes del equipo.", "Recording a conversation with team members."], ["Trabajo del equipo con la identidad de LogicPod.", "Teamwork with the LogicPod identity."], ["Reunión de trabajo con participantes presenciales y remotos.", "A working meeting with in-person and remote participants."], ["CONTACTO", "CONTACT US"], ["Hablemos de", "Let’s talk about"], ["tu operación.", "your operation."], ["Cuéntanos qué necesitas resolver. Revisaremos tus procesos, sistemas e integraciones para definir compatibilidad y alcance.", "Tell us what you need to solve. We will review your processes, systems and integrations to define fit and scope."], ["Nombre", "Name"], ["Correo laboral", "Work email address"], ["Empresa", "Company name"], ["Pedidos mensuales", "Monthly order volume"], ["Selecciona un volumen", "Select a volume"], ["Por definir", "To be defined"], ["Mensaje (opcional)", "Message (optional)"], ["Usaremos estos datos para responder a tu solicitud. Los campos con * son obligatorios.", "We will use these details to respond to your request. Fields marked * are required."], ["Solicitar diagnóstico", "Request an assessment"], ["NOSOTROS", "ABOUT US"], ["Logística como punto de partida.", "Logistics as our starting point."], ["Tecnología construida desde la experiencia operacional.", "Technology built from operational experience."], ["El equipo de LogicPod en su espacio de trabajo.", "The LogicPod team in their workspace."], ["Nuestra historia", "Our story"], ["El desarrollo de LogicPod parte de una necesidad concreta: conectar lo que ocurre en la bodega con la tecnología que lo soporta. La gestión de bodegas fue el punto de partida de nuestros productos.", "LogicPod’s development starts with a concrete need: connecting what happens in the warehouse with the technology that supports it. Warehouse management was the starting point for our products."], ["Hoy nos presentamos como la casa de software detrás de un portafolio propio: LogicPod WMS, LogicPod DIS y productos en evolución para facturación, tickets y reportes operacionales. También desarrollamos integraciones, funcionalidades a medida y experiencias white-label.", "Today, we are the software house behind a proprietary portfolio: LogicPod WMS, LogicPod DIS and evolving products for operational billing, ticketing and reporting. We also develop integrations, custom functionality and white-label experiences."], ["PROPÓSITO", "PURPOSE"], ["Transformar la forma en que las empresas viven la logística.", "Transform the way companies experience logistics."], ["Misión", "Mission"], ["Revolucionar la logística para optimizar operaciones, conectar procesos y acelerar el crecimiento empresarial.", "Revolutionize logistics to optimize operations, connect processes and accelerate business growth."], ["Visión", "Vision"], ["Ser el referente global en tecnología logística inteligente.", "Be the global benchmark in intelligent logistics technology."], ["Conoce lo que construimos.", "Explore what we build."], ["Explora nuestras soluciones", "Explore our solutions"], ["Gestión de bodegas para operaciones 3PL multicliente: recepción, inventario, picking, packing y despacho.", "Warehouse management for multi-client 3PL operations: receiving, inventory, picking, packing and dispatch."], ["SOLUCIONES LOGICPOD", "LOGICPOD SOLUTIONS"], ["Consultar alcance", "Discuss scope"], ["Todas las soluciones", "All solutions"], ["Conecta ERP, TMS, e-commerce y carriers según los flujos de datos de tu operación.", "Connect ERP, TMS, e-commerce and carriers based on your operational data flows."], ["SOLUCIONES LOGICPOD", "LOGICPOD SOLUTIONS"], ["Consultar alcance", "Discuss scope"], ["Todas las soluciones", "All solutions"], ["Integraciones con contexto operacional.", "Integrations with operational context."], ["Revisamos las interfaces disponibles, los flujos de datos y los requisitos técnicos de cada proyecto. El alcance se acuerda antes de implementar.", "We review available interfaces, data flows and technical requirements for each project. Scope is agreed before implementation."], ["Gracias por contactarnos.", "Thank you for contacting us."], ["Tu solicitud fue enviada. El equipo de LogicPod revisará la información para responder a tu consulta.", "Your request has been submitted. The LogicPod team will review the information to respond to your inquiry."], ["Volver al inicio", "Back to home"]].concat([
 [
  "Recepción, inventario y despacho.",
  "Receiving, inventory and dispatch."
 ],
 [
  "Recepción, inventario, picking, packing y despacho para operaciones multicliente.",
  "Receiving, inventory, picking, packing and dispatch for multi-client operations."
 ],
 [
  "Conecta ERP, TMS, e-commerce y carriers según los flujos de datos de tu operación.",
  "Connect ERP, TMS, e-commerce and carriers based on your operational data flows."
 ],
 [
  "Configuración, integraciones y funcionalidades específicas. Opciones white-label con la marca de tu empresa.",
  "Configuration, integrations and specific functionality. White-label options with your company’s brand."
 ],
 [
  "Consulta funcionalidades y disponibilidad.",
  "Check capabilities and availability."
 ],
 [
  "Publicaciones de nuestros canales oficiales.",
  "Posts from our official channels."
 ],
 [
  "FLUJO OPERATIVO",
  "OPERATIONAL WORKFLOW"
 ],
 [
  "WHITE-LABEL",
  "WHITE-LABEL"
 ]
,["Equipo","Team"],
 [
  "Software para",
  "Software for"
 ],
 [
  "logística.",
  "logistics."
 ],
 [
  "CASA DE SOFTWARE LOGÍSTICO",
  "LOGISTICS SOFTWARE HOUSE"
 ],
 [
  "LogicPod es una casa de software para operaciones logísticas. Desarrollamos productos propios para gestión de bodegas e integración de sistemas, con opciones white-label y desarrollo a medida.",
  "LogicPod is a software house for logistics operations. We develop proprietary products for warehouse management and system integration, with white-label options and custom development."
 ],
 [
  "Ver productos",
  "View products"
 ],
 [
  "Gestión de",
  "Warehouse management"
 ],
 [
  "bodegas 3PL.",
  "for 3PLs."
 ],
 [
  "Recepción, inventario, picking, packing y despacho para operadores 3PL multicliente. Revisamos procesos, clientes y requisitos de implementación para determinar el alcance del WMS.",
  "Receiving, inventory, picking, packing and dispatch for multi-client 3PL operators. We review processes, clients and implementation requirements to determine the WMS scope."
 ],
 [
  "Ver LogicPod WMS",
  "View LogicPod WMS"
 ],
 [
  "Integración de",
  "System"
 ],
 [
  "sistemas.",
  "integration."
 ],
 [
  "Conexión entre ERP, TMS, e-commerce y carriers. Evaluamos los sistemas, los flujos de datos y los requisitos técnicos para definir las integraciones.",
  "Connections between ERP, TMS, e-commerce and carriers. We assess systems, data flows and technical requirements to define the integrations."
 ],
 [
  "Ver LogicPod DIS",
  "View LogicPod DIS"
 ],
 [
  "Flujo WMS",
  "WMS workflow"
 ],
 [
  "El software en acción",
  "The software in action"
 ],
 [
  "Flujo ilustrativo de recepción, inventario y despacho. Las pantallas y los datos de esta muestra no representan una operación real.",
  "Illustrative receiving, inventory and dispatch workflow. The screens and data in this sample do not represent a live operation."
 ],
 [
  "DESARROLLO Y WHITE-LABEL",
  "DEVELOPMENT AND WHITE-LABEL"
 ],
 [
  "Desarrollo",
  "Custom"
 ],
 [
  "a medida.",
  "development."
 ],
 [
  "Definimos configuración, integraciones y desarrollos según los requisitos de tu operación. También ofrecemos opciones white-label: tu marca en la interfaz, con tecnología respaldada por LogicPod.",
  "We define configuration, integrations and development based on your operational requirements. We also offer white-label options: your brand on the interface, with technology backed by LogicPod."
 ],
 [
  "Ver flujo WMS",
  "View WMS workflow"
 ],
 [
  "Productos",
  "Products"
 ],
 [
  "LogicPod.",
  "LogicPod."
 ],
 [
  "WMS para bodegas 3PL. DIS para integraciones. Consulta la disponibilidad de Billing, Ticketing y Reporting.",
  "WMS for 3PL warehouses. DIS for integrations. Ask about the availability of Billing, Ticketing and Reporting."
 ],
 [
  "Equipo y",
  "Team and"
 ],
 [
  "novedades.",
  "updates."
 ],
 [
  "Publicaciones oficiales de LogicPod: actividad de la compañía y del equipo.",
  "Official LogicPod posts: company and team updates."
 ],
 [
  "PRODUCTOS Y ALCANCE",
  "PRODUCTS AND SCOPE"
 ],
 [
  "Preguntas",
  "Frequently asked"
 ],
 [
  "frecuentes.",
  "questions."
 ],
 [
  "Funciones, disponibilidad y requisitos de evaluación.",
  "Capabilities, availability and assessment requirements."
 ],
 [
  "¿Qué cubre LogicPod WMS?",
  "What does LogicPod WMS cover?"
 ],
 [
  "Recepción, inventario, picking, packing y despacho en bodegas 3PL multicliente. La configuración y los procesos soportados se confirman durante la evaluación.",
  "Receiving, inventory, picking, packing and dispatch in multi-client 3PL warehouses. Configuration and supported processes are confirmed during the assessment."
 ],
 [
  "¿Qué integra LogicPod DIS?",
  "What does LogicPod DIS integrate?"
 ],
 [
  "ERP, TMS, plataformas de e-commerce y carriers. Cada integración depende de las interfaces disponibles y de los flujos de datos definidos para el proyecto.",
  "ERP, TMS, e-commerce platforms and carriers. Each integration depends on the available interfaces and the data flows defined for the project."
 ],
 [
  "¿Están disponibles Billing, Ticketing y Reporting?",
  "Are Billing, Ticketing and Reporting available?"
 ],
 [
  "Son productos en evolución. La disponibilidad, las funcionalidades y las condiciones de implementación se confirman con el equipo.",
  "These products are in development. Availability, capabilities and implementation conditions are confirmed with our team."
 ],
 [
  "¿Ofrecen white-label y desarrollo a medida?",
  "Do you offer white-label and custom development?"
 ],
 [
  "Sí. Podemos definir una interfaz con la marca del cliente e implementar desarrollos específicos. El alcance, las integraciones y las condiciones se acuerdan por proyecto.",
  "Yes. We can define an interface with the client’s brand and implement specific developments. Scope, integrations and terms are agreed per project."
 ],
 [
  "¿Qué necesitan para evaluar una operación?",
  "What do you need to assess an operation?"
 ],
 [
  "Procesos de bodega, sistemas actuales, integraciones requeridas, clientes y volúmenes de referencia. El diagnóstico se realiza con los responsables de Operaciones y TI.",
  "Warehouse processes, current systems, required integrations, clients and reference volumes. The assessment is conducted with Operations and IT leads."
 ],
 [
  "Contacto",
  "Sales"
 ],
 [
  "comercial.",
  "contact."
 ],
 [
  "Consultas sobre productos, integraciones, white-label y desarrollo a medida.",
  "Questions about products, integrations, white-label and custom development."
 ],
 [
  "Ver canales de contacto",
  "View contact channels"
 ],
 [
  "Diagnóstico",
  "Operational"
 ],
 [
  "operacional.",
  "assessment."
 ],
 [
  "Revisión de procesos, sistemas e integraciones para definir compatibilidad y alcance.",
  "Review of processes, systems and integrations to define fit and scope."
 ],
 [
  "Consultar diagnóstico",
  "Ask about an assessment"
 ],
 [
  "Contactar con LogicPod",
  "Contact LogicPod"
 ],
 [
  "Canales oficiales para consultas sobre productos y servicios.",
  "Official channels for product and service enquiries."
 ],
 [
  "Indica el producto y los requisitos de tu operación al contactar al equipo.",
  "Include the product and your operational requirements when contacting our team."
 ],
 [
  "Comparte tus procesos, sistemas actuales y las integraciones que necesitas evaluar.",
  "Share your processes, current systems and the integrations you need to assess."
 ],
 [
  "LogicPod en LinkedIn",
  "LogicPod on LinkedIn"
 ],
 [
  "LogicPod en Instagram",
  "LogicPod on Instagram"
 ],
 [
  "Los enlaces abren el perfil oficial en una pestaña nueva.",
  "Links open the official profile in a new tab."
 ],
 [
  "Desplázate para ver el flujo",
  "Scroll to view the workflow"
 ],
 [
  "Flujo completado",
  "Workflow complete"
 ],
 [
  "Flujo en reproducción…",
  "Workflow playing…"
 ],
 [
  "Flujo WMS en reproducción. A continuación verás los productos.",
  "WMS workflow playing. Products are next."
 ],
 [
  "Flujo ilustrativo de LogicPod WMS.",
  "Illustrative LogicPod WMS workflow."
 ]
,["Operar un 3PL requiere más que software. LogicPod WMS conecta la ejecución y el control de bodega con un equipo que comprende la operación.","Running a 3PL takes more than software. LogicPod WMS connects warehouse execution and control with a team that understands the operation."],
 [
  "Software propio.",
  "Proprietary software."
 ],
 [
  "Para logística.",
  "For logistics."
 ],
 [
  "DISEÑAMOS EL FUTURO DE LA LOGÍSTICA",
  "DESIGNING THE FUTURE OF LOGISTICS"
 ],
 [
  "LogicPod es una casa de software especializada en operaciones logísticas. Desarrollamos productos propios desde los problemas reales de la operación, con un equipo que se involucra en cada solución.",
  "LogicPod is a software house specialized in logistics operations. We build proprietary products around real operational problems, backed by a team that takes ownership of each solution."
 ],
 [
  "CONSTRUIR DESDE LA OPERACIÓN",
  "BUILT FROM THE OPERATION"
 ],
 [
  "Problemas reales.",
  "Real problems."
 ],
 [
  "Software propio.",
  "Proprietary software."
 ],
 [
  "Nuestro propósito es transformar cómo las empresas viven la logística. Partimos del trabajo en bodega y de sus desafíos para desarrollar tecnología que simplifique procesos, conecte información y facilite el control operativo.",
  "Our purpose is to transform the way companies experience logistics. We start with warehouse work and its challenges to build technology that simplifies processes, connects information and supports operational control."
 ],
 [
  "Conoce nuestros productos",
  "Explore our products"
 ],
 [
  "LA EXPERIENCIA ES TUYA",
  "THE EXPERIENCE IS YOURS"
 ],
 [
  "Tu marca.",
  "Your brand."
 ],
 [
  "Nuestra tecnología.",
  "Our technology."
 ],
 [
  "Con opciones white-label y desarrollo a medida, podemos adaptar la experiencia a tu operación. El cliente controla la experiencia); LogicPod desarrolla y respalda la tecnología. El alcance se define contigo, desde el diagnóstico.",
  "With white-label options and custom development, we can adapt the experience to your operation. The client controls the experience; LogicPod builds and supports the technology. We define the scope with you, starting with an operational assessment."
 ],
 [
  "Conversemos sobre tu operación",
  "Let’s discuss your operation"
 ],
 [
  "Experiencia WMS",
  "WMS experience"
 ],
 [
  "UNA MIRADA A LOGICPOD WMS",
  "A LOOK AT LOGICPOD WMS"
 ],
 [
  "El software en acción",
  "The software in action"
 ],
 [
  "Productos propios.",
  "Proprietary products."
 ],
 [
  "Una",
  "One"
 ],
 [
  "misma casa.",
  "software house."
 ],
 [
  "LogicPod respalda cada producto. Elige el área que necesitas resolver y conversemos sobre su alcance.",
  "LogicPod stands behind every product. Choose the area you need to address and let’s discuss its scope."
 ],
 [
  "Gestión de bodegas",
  "Warehouse management"
 ],
 [
  "Integraciones",
  "Integrations"
 ],
 [
  "Tickets operativos",
  "Operational tickets"
 ],
 [
  "Facturación operacional",
  "Operational billing"
 ],
 [
  "Reportes y dashboards",
  "Reports and dashboards"
 ],
 [
  "Gestión de bodegas para 3PL multicliente.",
  "Warehouse management for multi-client 3PLs."
 ],
 [
  "Conecta ERP, TMS, e-commerce y carriers.",
  "Connect ERP, TMS, e-commerce and carriers."
 ],
 [
  "Gestión de tickets internos de operación.",
  "Internal operational ticket management."
 ],
 [
  "Facturación de actividades operativas.",
  "Billing for operational activities."
 ],
 [
  "Reportes y dashboards operacionales.",
  "Operational reports and dashboards."
 ],
 [
  "Activo",
  "Active"
 ],
 [
  "Consultar alcance",
  "Discuss scope"
 ],
 [
  "En evolución",
  "In development"
 ],
 [
  "Billing, Ticketing y Reporting: disponibilidad y funcionalidades según el alcance acordado.",
  "Billing, Ticketing and Reporting: availability and functionality depend on the agreed scope."
 ],
 [
  "Innovación, integridad, responsabilidad y transparencia: conoce a las personas que dan forma a nuestros productos.",
  "Innovation, integrity, responsibility and transparency: meet the people who shape our products."
 ],
 [
  "DIAGNÓSTICO PRIMERO",
  "ASSESSMENT FIRST"
 ],
 [
  "Primero entendemos",
  "First, we understand"
 ],
 [
  "Operaciones y TI conocen los retos del día a día. Trabajamos contigo para entender procesos, sistemas y prioridades antes de proponer un producto, una integración o un desarrollo a medida.",
  "Operations and IT know the day-to-day challenges. We work with you to understand processes, systems and priorities before proposing a product, an integration or custom development."
 ],
 [
  "Hablar de mi operación",
  "Discuss my operation"
 ],
 [
  "¿LogicPod y LogicPod WMS son lo mismo?",
  "Are LogicPod and LogicPod WMS the same?"
 ],
 [
  "LogicPod es la casa de software. LogicPod WMS es su producto de gestión de bodegas para operadores 3PL multicliente. Cada producto tiene un propósito propio y cuenta con el respaldo de LogicPod.",
  "LogicPod is the software house. LogicPod WMS is its warehouse management product for multi-client 3PL operators. Each product has its own purpose and is backed by LogicPod."
 ],
 [
  "¿Qué productos desarrolla LogicPod?",
  "What products does LogicPod develop?"
 ],
 [
  "El portafolio incluye LogicPod WMS para gestión de bodegas y LogicPod DIS para integraciones. LogicPod Billing, LogicPod Ticketing y LogicPod Reporting están en evolución; su disponibilidad y alcance se revisan con el equipo.",
  "The portfolio includes LogicPod WMS for warehouse management and LogicPod DIS for integrations. LogicPod Billing, LogicPod Ticketing and LogicPod Reporting are evolving; availability and scope are reviewed with our team."
 ],
 [
  "¿Para quién es LogicPod WMS?",
  "Who is LogicPod WMS for?"
 ],
 [
  "Para operadores 3PL multicliente de distintos tamaños. En cada caso evaluamos procesos, clientes, integraciones y requisitos de implementación para determinar la compatibilidad.",
  "For multi-client 3PL operators of different sizes. We assess processes, clients, integrations and implementation requirements in each case to determine fit."
 ],
 [
  "¿Puedo usar mi propia marca?",
  "Can I use my own brand?"
 ],
 [
  "LogicPod ofrece opciones white-label. El cliente controla la experiencia y LogicPod respalda la tecnología. La configuración, las integraciones y los desarrollos se definen según el alcance acordado.",
  "LogicPod offers white-label options. The client controls the experience and LogicPod supports the technology. Configuration, integrations and development are defined according to the agreed scope."
 ],
 [
  "¿Cómo empezamos?",
  "How do we get started?"
 ],
 [
  "Comenzamos por un diagnóstico operacional con tu equipo. Buscamos entender los retos antes de proponer una solución. La experiencia animada de este sitio es ilustrativa: sus datos y pantallas son de demostración.",
  "We start with an operational assessment with your team. We seek to understand the challenges before proposing a solution. The animated experience on this site is illustrative: its data and screens are for demonstration."
 ],
 [
  "Comparte el contexto de tu operación y las preguntas que quieres resolver con el equipo de LogicPod.",
  "Share the context of your operation and the questions you want to discuss with the LogicPod team."
 ],
 [
  "Conversemos sobre los procesos, las integraciones y los retos que tu equipo necesita resolver. LogicPod es la casa de software detrás de los productos.",
  "Let’s discuss the processes, integrations and challenges your team needs to address. LogicPod is the software house behind the products."
 ],
 [
  "DIAGNÓSTICO OPERACIONAL",
  "OPERATIONAL ASSESSMENT"
 ],
 [
  "Entendamos",
  "Let’s understand"
 ],
 [
  "El primer paso es comprender cómo trabajas, dónde están las fricciones y qué necesitas conectar. Desde ahí evaluamos juntos el camino tecnológico.",
  "The first step is to understand how you work, where the friction is and what you need to connect. From there, we assess the technology path together."
 ],
 [
  "Solicitar diagnóstico",
  "Request an assessment"
 ],
 [
  "Cuéntanos sobre tus procesos, sistemas y retos operativos",
  "Tell us about your processes, systems and operational challenges"
 ],
 [
  "La solicitud de diagnóstico por este formulario estará disponible próximamente.",
  "Assessment requests through this form will be available soon."
 ]
,["Plataformas", "Platforms"], ["Plataformas LogicPod", "LogicPod platforms"], ["Ver todas las plataformas", "View all platforms"], ["Nosotros", "About us"], ["Tu logística.", "Your logistics."], ["Más conectada.", "More connected."], ["Explora las plataformas de LogicPod y encuentra tu punto de partida para gestionar la operación logística.", "Explore LogicPod platforms and find your starting point for managing logistics operations."], ["Explorar plataformas", "Explore platforms"], ["VISIBILIDAD DEL INVENTARIO", "INVENTORY VISIBILITY"], ["Cada producto.", "Every product."], ["En su lugar.", "In its place."], ["El inventario empieza por saber qué tienes y dónde está. Conoce WMS, la plataforma de LogicPod para recepción, inventario y despacho.", "Inventory starts with knowing what you have and where it is. Discover WMS, the LogicPod platform for receiving, inventory and dispatch."], ["Explorar WMS", "Explore WMS"], ["DE LA RECEPCIÓN AL DESPACHO", "FROM RECEIVING TO DISPATCH"], ["Cada etapa.", "Every stage."], ["En perspectiva.", "In perspective."], ["Recibir, organizar y despachar son partes de una misma operación. La siguiente experiencia muestra este recorrido de forma ilustrativa.", "Receiving, organizing and dispatching are parts of the same operation. The following experience illustrates this journey."], ["Ver la experiencia", "View the experience"], ["LA OPERACIÓN EN ACCIÓN", "OPERATIONS IN ACTION"], ["De la recepción", "From receiving"], ["al despacho.", "to dispatch."], ["Un recorrido ilustrativo por WMS.", "An illustrative WMS journey."], ["Datos y pantallas de demostración.", "Demonstration data and screens."], ["Vista de demostración.", "Demonstration view."], ["Datos de demostración.", "Demonstration data."], ["Datos de ejemplo", "Sample data"], ["Producto de ejemplo", "Sample product"], ["Comienza por WMS o consulta al equipo por la plataforma que necesitas.", "Start with WMS or ask our team about the platform you need."], ["Consultar producto", "Ask about this product"], ["Recepción, inventario y despacho", "Receiving, inventory and dispatch"], ["Recepción, inventario y despacho en una sola operación.", "Receiving, inventory and dispatch in one operation."], ["Conoce al equipo y la actividad de LogicPod a través de nuestras publicaciones.", "Get to know the team and what is happening at LogicPod through our posts."], ["TU SIGUIENTE PASO", "YOUR NEXT STEP"], ["Empieza por", "Start with"], ["tu operación.", "your operation."], ["Identifica qué necesitas revisar: recepción, inventario o despacho. Explora WMS o prepara tus preguntas para conversar con el equipo.", "Identify what you need to review: receiving, inventory or dispatch. Explore WMS or prepare your questions for our team."], ["Hablar con el equipo", "Talk to our team"], ["Volver a ver la experiencia", "Replay the experience"], ["ANTES DE EMPEZAR", "BEFORE YOU START"], ["Resuelve tus", "Get answers to"], ["primeras dudas.", "your first questions."], ["Qué puedes explorar aquí y cómo dar el siguiente paso con LogicPod.", "What you can explore here and how to take the next step with LogicPod."], ["¿Por dónde empiezo?", "Where should I start?"], ["Si buscas gestionar recepción, inventario y despacho, comienza por WMS. Para conocer las demás plataformas, revisa el ecosistema y consulta al equipo por tu necesidad específica.", "If you want to manage receiving, inventory and dispatch, start with WMS. To learn about the other platforms, explore the ecosystem and ask our team about your specific needs."], ["¿La animación muestra una operación real?", "Does the animation show a real operation?"], ["Es una vista ilustrativa del recorrido logístico. Los datos y las pantallas de la experiencia son de demostración.", "It is an illustrative view of the logistics journey. The data and screens in the experience are for demonstration."], ["¿Cómo puedo conocer mejor una plataforma?", "How can I learn more about a platform?"], ["Explora las plataformas y prepara las preguntas de tu operación. Puedes encontrar al equipo en LinkedIn e Instagram; el formulario y la agenda de demos aún están en preparación.", "Explore the platforms and prepare questions about your operation. You can find our team on LinkedIn and Instagram; the form and demo scheduling are still being prepared."], ["¿Dónde puedo encontrar a LogicPod?", "Where can I find LogicPod?"], ["El mapa destaca nuestras ubicaciones en Estados Unidos y Nueva Zelanda. Revisa la sección Dónde estamos para explorar las ciudades.", "The map highlights our locations in the United States and New Zealand. Explore the Locations section to see the cities."], ["Comparte el contexto de tu operación y las preguntas que quieres resolver con el equipo de LogicPod.", "Share the context of your operation and the questions you want to discuss with the LogicPod team."], ["Prepara un recorrido por WMS centrado en recepción, inventario y despacho. La agenda estará disponible próximamente.", "Prepare for a WMS walkthrough focused on receiving, inventory and dispatch. Scheduling will be available soon."], ["También puedes encontrarnos en", "You can also find us on"], ["e", "and"],
  ['Plataforma','Platform'],['Cómo funciona','How it works'],['Dónde estamos','Locations'],['FAQ','FAQ'],
  ['Contáctanos','Contact us'],['Descubre la plataforma','Discover the platform'],['Cómo trabajamos','How we work'],
  ['LA EXPERIENCIA LOGICPOD','THE LOGICPOD EXPERIENCE'],['EL ECOSISTEMA LOGICPOD','THE LOGICPOD ECOSYSTEM'],
  ['Tu operación.','Your operation.'],['Un','One'],['ecosistema.','ecosystem.'],['Cinco productos.','Five products.'],['Una visión compartida.','One shared vision.'],
  ['Conocer producto','Explore product'],['Productos de LogicPod','LogicPod products'],['Producto 05','Product 05'],['Desliza para explorar los productos.','Swipe to explore the products.'],
  ['Publicaciones de LogicPod','LogicPod posts'],['Publicaciones anteriores','Previous posts'],['Publicaciones siguientes','Next posts'],['Seleccionar publicación','Select a post'],['Desliza para ver más publicaciones.','Swipe to see more posts.'],
  ['Contenido compartido en Instagram.','Shared on Instagram.'],['Ver esta publicación en Instagram','View this post on Instagram'],['Publicación de LogicPod en Instagram','LogicPod post on Instagram'],['Publicación de Instagram','Instagram Post'],['Cargando publicación…','Loading post…'],['La publicación no está disponible aquí. Puedes verla en Instagram.','This post is unavailable here. You can view it on Instagram.'],
  ['DENTRO DE LOGICPOD','INSIDE LOGICPOD'],['Conoce más','Learn more'],['de','about'],['nosotros.','us.'],
  ['Detrás de cada proceso,','Behind every process,'],['hay mucho que contar.','there is a story to tell.'],['Dale play a nuestra historia.','Press play on our story.'],
  ['Videos de LogicPod','LogicPod videos'],['Ver la historia','Watch the story'],['DEMO','DEMO'],
  ['Nuestro equipo','Our team'],['Un equipo. Una visión.','One team. One vision.'],['Nuestro día a día','Our everyday life'],['Más cerca. Más simple.','Closer. Simpler.'],
  ['El mundo LogicPod','The LogicPod world'],['Todo conectado.','Everything connected.'],['Lo que nos inspira','What inspires us'],['Detrás de cada idea.','Behind every idea.'],['Lo que viene','What is next'],['Siempre en movimiento.','Always moving.'],
  ['Videos anteriores','Previous videos'],['Videos siguientes','Next videos'],['Seleccionar video','Select a video'],['Cerrar video','Close video'],
  ['Reproducir videos','Play videos'],['Pausar videos','Pause videos'],['Este video no está disponible.','This video is unavailable.'],['UNA MIRADA A NUESTRO MUNDO','A LOOK INSIDE OUR WORLD'],['Video de muestra','Sample video'],['Ver publicación original','View original post'],['Cierra el video para volver a explorar.','Close the video to keep exploring.'],
  ['Dónde','Where'],['estamos.','we are.'],['Estados Unidos','United States'],['Nueva Zelanda','New Zealand'],['Nuestras ubicaciones','Our locations'],['Ubicaciones en Estados Unidos','United States locations'],['Mapa de ubicaciones','Locations map'],['Mapa de Estados Unidos y Nueva Zelanda con siete ciudades destacadas','Map of the United States and New Zealand highlighting seven cities'],['Mapa completo: siete ciudades destacadas.','Map complete: seven highlighted cities.'],
  ['TODO EN PERSPECTIVA','EVERYTHING IN PERSPECTIVE'],['Sin','Without'],['límites.','limits.'],['Vuelve a la experiencia','Back to the experience'],['LA VISIÓN COMPLETA.','THE BIG PICTURE.'],
  ['PREGUNTAS FRECUENTES','FREQUENTLY ASKED QUESTIONS'],['Preguntas frecuentes','Frequently asked questions'],['Un poco más','A little more'],['claridad.','clarity.'],
  ['CONTACTO','CONTACT'],['Contacta','Contact'],['con nosotros.','us.'],['AGENDA UNA DEMO','BOOK A DEMO'],['Agenda','Book'],['una demo.','a demo.'],['Agendar una demo','Book a demo'],['Cuéntanos qué te gustaría ver en la demo','Tell us what you would like to see in the demo'],['El agendamiento de demos estará disponible próximamente.','Demo scheduling will be available soon.'],['Solicitar demo','Request a demo'],
  ['TU PRÓXIMO CAPÍTULO','YOUR NEXT CHAPTER'],['Conectemos.','Let\'s connect.'],['Una idea. Muchas posibilidades.','One idea. Many possibilities.'],['Contactar con nosotros','Contact us'],
  ['Nombre','Name'],['Correo corporativo','Work Email'],['Nombre de empresa','Company Name'],['Mensaje','Message'],['Deja un mensaje','Leave a message'],['El envío de mensajes estará disponible próximamente.','Message sending will be available soon.'],['Enviar mensaje','Send message'],['Cerrar','Close'],
  ['Saltar al contenido','Skip to content'],['Abrir menú','Open menu'],['Cerrar menú','Close menu'],['Navegación principal','Main navigation'],['Navegación del pie','Footer navigation'],['Siguiente sección','Next section'],['Volver al inicio','Back to top'],['LogicPod, inicio','LogicPod, home'],['LogicPod, volver al inicio','LogicPod, back to top'],
  ['Español Latinoamérica','Latin American Spanish'],['Inglés Norteamérica','North American English'],['Seleccionar idioma','Select language'],
  ['Introducción interactiva de LogicPod','Interactive LogicPod introduction'],['Introducción','Introduction'],['Animación en curso…','Animation playing…'],['Introducción completada','Introduction complete'],['Desliza una vez para iniciar','Scroll once to start'],['Continúa automáticamente','Continues automatically'],['Introducción en curso. Enseguida verás la plataforma.','Introduction playing. The platform is coming up next.'],
  ['Espacio de trabajo LogicPod','LogicPod Workspace'],['Recepción','Reception'],['Inventario','Inventory'],['Despacho','Dispatch'],['ESPACIO DE TRABAJO','WORKSPACE'],['OPERACIONES','OPERATIONS'],['Almacén 01','Warehouse 01'],['Resumen','Overview'],['Recepción de productos','Product reception'],['Visibilidad del inventario','Inventory visibility'],['Control de despacho','Dispatch control'],
  ['Recibir producto','Receive product'],['Ver ubicaciones','View locations'],['Confirmar despacho','Confirm dispatch'],['Completado','Completed'],['Despachado','Dispatched'],['UNIDADES PREVISTAS','EXPECTED UNITS'],['RECIBIDAS','RECEIVED'],['RECEPCIONES ABIERTAS','OPEN RECEIPTS'],['UNIDADES DISPONIBLES','AVAILABLE UNITS'],['UBICACIONES','LOCATIONS'],['PRODUCTOS','PRODUCTS'],['PEDIDOS','ORDERS'],['LISTOS PARA ENVIAR','READY TO SHIP'],['DESPACHADOS','DISPATCHED'],['Zona A','Zone A'],['Zona B','Zone B'],['Zona C','Zone C'],['Preparación','Picking'],['Reserva','Reserve'],['Paquetes','Bundles'],['Distribución por zona','Distribution by zone'],['Ubicaciones activas','Active locations'],['Recepciones de entrada','Inbound receipts'],['Pedidos de salida','Outbound orders'],['RECEPCIÓN','RECEIPT'],['PEDIDO','ORDER'],['PRODUCTO','PRODUCT'],['UNIDADES','UNITS'],['ESTADO','STATUS'],['Pendiente','Pending'],['Recibido','Received'],['Listo','Ready'],['Operación completada','Operation complete'],['Listo para recibir','Ready to receive'],['Listo para despachar','Ready to dispatch'],['PROTOTIPO','PROTOTYPE'],['Operación completada.','Operation completed.'],
  ['Ilustración de inventario y almacén con un panel de control, cajas, lectores de códigos y ubicaciones.','Warehouse and inventory illustration with a dashboard, boxes, barcode scanners and locations.'],
  ['Estantería de inventario con cajas, ubicaciones y plantas.','Inventory shelving with boxes, locations and plants.'],['Camión de reparto con cajas y una ruta de entrega.','Delivery truck with boxes and a delivery route.'],['Pasillo de almacén con estanterías y cajas organizadas.','Warehouse aisle with shelving and organized boxes.'],['Cajas sobre una línea de rodillos en un centro de distribución.','Boxes on a roller conveyor in a distribution center.'],['Escáner de códigos de barras sobre una caja logística.','Barcode scanner on a shipping box.'],['Mesa de despacho con caja, etiquetas y documentos.','Dispatch desk with a box, labels and documents.'],['Camión junto a un muelle de carga de un almacén.','Truck next to a warehouse loading dock.']
 ]))).map(([es,en])=>({es,en}));
 const lookup=new Map();focusPairs.concat(receiptPairs,transportPairs,addedPairs,pairs).forEach(pair=>{if(!lookup.has(pair.es))lookup.set(pair.es,pair);if(!lookup.has(pair.en))lookup.set(pair.en,pair);});
 const normalize=value=>String(value).trim().replace(/\s+/g,' ');
 const records=new WeakMap(),attributeRecords=new WeakMap();
 const attributes=['aria-label','aria-description','placeholder','alt','title'];
 const control=document.getElementById('site-language');
 let locale='es-419',pending=false;
 const language=()=>locale==='en-US'?'en':'es';
 function phrase(value,target){
  const key=normalize(value),pair=lookup.get(key);if(pair)return pair[target];
  if(key.includes(' · '))return key.split(' · ').map(part=>phrase(part,target)).join(' · ');
  let match;
  if((match=/^(?:Ver publicación|View post) (\d+)$/.exec(key)))return (target==='es'?'Ver publicación ':'View post ')+match[1];
  if((match=/^(?:Publicación|Post) (\d+) (?:de|of) (\d+)$/.exec(key)))return (target==='es'?'Publicación ':'Post ')+match[1]+(target==='es'?' de ':' of ')+match[2];
  if((match=/^Consultar (LogicPod .+)$/.exec(key)))return target==='es'?'Consultar '+match[1]:'Ask about '+match[1];
  if((match=/^(?:Consultar sobre|Ask about) (.+)$/.exec(key)))return (target==='es'?'Consultar sobre ':'Ask about ')+phrase(match[1],target);
  if((match=/^(?:Conocer|Explore) (.+)$/.exec(key)))return (target==='es'?'Conocer ':'Explore ')+phrase(match[1],target);
  if((match=/^(?:Ampliar video|Expand video): (.+)$/.exec(key)))return (target==='es'?'Ampliar video: ':'Expand video: ')+phrase(match[1],target);
  if((match=/^(?:Ver video|View video) (\d+): (.+)$/.exec(key)))return (target==='es'?'Ver video ':'View video ')+match[1]+': '+phrase(match[2],target);
  if((match=/^(Reception|Inventory|Dispatch|Recepción|Inventario|Despacho) demonstration$/.exec(key)))return target==='es'?'Demostración de '+phrase(match[1],'es'):phrase(match[1],'en')+' demonstration';
  if((match=/^(Reception|Inventory|Dispatch|Recepción|Inventario|Despacho) \/ (Overview|Resumen)$/.exec(key)))return phrase(match[1],target)+' / '+phrase(match[2],target);
  if((match=/^(\d+) (units|unidades)$/.exec(key)))return match[1]+(target==='es'?' unidades':' units');
  if((match=/^(Zone|Zona) ([ABC]) · (Picking|Reserve|Bundles|Preparación|Reserva|Paquetes)$/.exec(key)))return (target==='es'?'Zona ':'Zone ')+match[2]+' · '+({es:{Picking:'Preparación',Reserve:'Reserva',Bundles:'Paquetes'},en:{Preparación:'Picking',Reserva:'Reserve',Paquetes:'Bundles'}}[target][match[3]]||match[3]);
  return key;
 }
 function convert(raw,record){
  const key=normalize(raw);if(!key)return {value:raw,record:null};
  let pair=record&&[record.es,record.en].includes(key)?record:lookup.get(key);
  if(!pair){const es=phrase(key,'es'),en=phrase(key,'en');if(es!==en)pair={es,en};}
  if(!pair)return {value:raw,record:null};
  return {value:raw.replace(raw.trim(),pair[language()]),record:pair};
 }
 function syncControl(){
  control.value=locale;
  const options=[...document.querySelectorAll('[data-language]')];
  options.forEach(option=>option.setAttribute('aria-selected',String(option.dataset.language===locale)));
  const selected=options.find(option=>option.dataset.language===locale);
  const label=selected?.querySelector('span')?.textContent||'';
  control.querySelector('[data-language-label]').textContent=label;
  control.setAttribute('aria-label',(language()==='es'?'Idioma: ':'Language: ')+label);
 }
 const observer=new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;apply();});}});
 function apply(){
  observer.disconnect();
  const walker=document.createTreeWalker(document.body,4);
  while(walker.nextNode()){
   const node=walker.currentNode;
   if(node.parentElement?.closest('script,style,textarea,input,[data-i18n-ignore]'))continue;
   const result=convert(node.nodeValue,records.get(node));
   if(result.record)records.set(node,result.record);
   if(result.value!==node.nodeValue)node.nodeValue=result.value;
  }
  document.querySelectorAll(attributes.map(attr=>`[${attr}]`).join(',')).forEach(element=>{
   if(element.closest('script,style,[data-i18n-ignore]'))return;
   const saved=attributeRecords.get(element)||{};
   attributes.forEach(attr=>{if(!element.hasAttribute(attr))return;const result=convert(element.getAttribute(attr),saved[attr]);if(result.record)saved[attr]=result.record;if(result.value!==element.getAttribute(attr))element.setAttribute(attr,result.value);});
   attributeRecords.set(element,saved);
  });
  document.documentElement.lang=locale;
  document.querySelectorAll('.lpm-labels,.lpm-mobile-nav,.lpm-country').forEach(element=>element.lang=locale);
  const pageTitle=document.querySelector('main h1')?.textContent.trim()||'LogicPod';document.title=pageTitle.includes('LogicPod')?pageTitle:pageTitle+' — LogicPod';
  const description=document.querySelector('meta[name="description"]');if(description)description.content=language()==='es'?'LogicPod desarrolla productos propios para operaciones logísticas. Conoce LogicPod WMS, LogicPod DIS y nuestro enfoque de diagnóstico, desarrollo y acompañamiento.':'LogicPod builds proprietary products for logistics operations. Explore LogicPod WMS, LogicPod DIS and our approach to assessment, development and partnership.';
  syncControl();
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
 }
 function setLocale(value){
  locale=value==='en-US'?'en-US':'es-419';
  try{localStorage.setItem('logicpod-language',locale);}catch{}
  apply();document.dispatchEvent(new CustomEvent('logicpod:languagechange',{detail:{locale}}));
 }
 control.addEventListener('change',()=>setLocale(control.value));
 let saved;try{saved=localStorage.getItem('logicpod-language');}catch{}
 setLocale(saved||control.value);
 window.LogicPodI18n={setLocale,get locale(){return locale;},translate:value=>phrase(value,language()),refresh:apply};
})();
