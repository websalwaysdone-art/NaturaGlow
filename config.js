/* ============================================================
   NaturaGlow · Configuración de la plantilla
   ============================================================
   Este es el ÚNICO archivo que necesitas editar para adaptar la
   tienda a tu marca. Después de guardar los cambios, recarga la
   página (no hace falta compilar nada).

   Notas importantes:
   - Los textos que se muestran en la web se insertan con
     textContent, así que no se interpreta HTML dentro de ellos.
   - Las secciones marcadas como "EJEMPLO" son contenido de
     demostración: sustitúyelas por información real antes de
     publicar la tienda.
   - El aviso visible de demostración se desactiva al final con
     demoNotice.enabled = false.
   ============================================================ */

window.NATURAGLOW_CONFIG = {
    /* --------------------------------------------------------
       MARCA
       - name: nombre visible en logo, pie y títulos.
       - logo.image: ruta a tu logo (p. ej. "images/logo.svg").
         Si se deja vacío se usa un círculo con la inicial.
       - logo.initial: letra del círculo cuando no hay imagen.
       - description: texto breve del pie de página.
       -------------------------------------------------------- */
    brand: {
        name: "NaturaGlow",
        logo: {
            image: "",
            initial: "N"
        },
        description: "Cuidado de la piel natural y sostenible. Comprometidos con tu belleza y el bienestar del planeta."
    },

    /* --------------------------------------------------------
       COLORES DE LA MARCA (variables CSS)
       Los valores por defecto mantienen la paleta original
       ajustada para cumplir contraste AA.
       -------------------------------------------------------- */
    theme: {
        primary: "#8B4513",
        primaryHover: "#6f3610",
        secondary: "#4a7050",
        secondaryHover: "#3d5e42",
        accent: "#fefae0",
        background: "#ffffff",
        textDark: "#2c2c2c",
        textMuted: "#565656",
        footerBackground: "#2c2c2c"
    },

    /* --------------------------------------------------------
       MONEDA
       Código ISO 4217 y configuración regional para formatear
       precios (ej.: EUR + es-ES -> 29,99 €; MXN + es-MX -> $29.99).
       -------------------------------------------------------- */
    currency: {
        code: "EUR",
        locale: "es-ES"
    },

    /* --------------------------------------------------------
       DATOS DE CONTACTO (EJEMPLO)
       Sustitúyelos por los datos reales de tu tienda.
       -------------------------------------------------------- */
    contact: {
        email: "hola@naturaglow.com",
        phone: "+34 900 123 456",
        address: "Calle Natural 123, Madrid, España"
    },

    /* --------------------------------------------------------
       WHATSAPP (EJEMPLO)
       - number: número en formato internacional, solo dígitos,
         sin "+" ni espacios (ej.: 34600123456).
       - Los mensajes se codifican con encodeURIComponent.
       -------------------------------------------------------- */
    whatsapp: {
        number: "34600000000",
        orderIntro: "¡Hola! Quiero hacer un pedido en NaturaGlow:",
        orderOutro: "Gracias.",
        contactMessage: "Hola, me gustaría recibir más información sobre NaturaGlow."
    },

    /* --------------------------------------------------------
       REDES SOCIALES (EJEMPLO)
       Iconos disponibles: "instagram", "facebook", "twitter".
       Elimina las entradas que no uses o añade las que quieras
       con una URL real (no se admiten enlaces vacíos).
       -------------------------------------------------------- */
    social: [
        { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/" },
        { label: "Facebook", icon: "facebook", url: "https://www.facebook.com/" },
        { label: "Twitter", icon: "twitter", url: "https://twitter.com/" }
    ],

    /* --------------------------------------------------------
       IMÁGENES PRINCIPALES
       - hero: fondo de la portada (local, optimizado).
       - avatar: avatar genérico SVG para los testimonios.
         No se usan fotos de personas.
       -------------------------------------------------------- */
    images: {
        hero: "images/hero.webp",
        heroAlt: "Placas con gotas de aceite y crema sobre fondo beige con hojas verdes",
        avatar: "images/avatar.svg"
    },

    /* --------------------------------------------------------
       PORTADA
       - badge: texto de la etiqueta superior.
       - stats: cifras destacadas (EJEMPLO).
       -------------------------------------------------------- */
    hero: {
        badge: "100% Natural · Orgánico · Sostenible",
        stats: [
            { value: "100%", label: "Natural" },
            { value: "50k+", label: "Clientes Felices" },
            { value: "4.9", label: "Calificación" }
        ]
    },

    /* --------------------------------------------------------
       CIFRAS DE EJEMPLO (sección de testimonios)
       Modifícalas o elimínalas según datos reales.
       -------------------------------------------------------- */
    stats: [
        { value: "50k+", label: "Clientes Satisfechas" },
        { value: "4.9", label: "Calificación Promedio" },
        { value: "98%", label: "Recomendarían" },
        { value: "15k+", label: "Reseñas 5 Estrellas" }
    ],

    /* --------------------------------------------------------
       BENEFICIOS Y CERTIFICACIONES (EJEMPLO)
       Iconos disponibles: "shield", "droplet", "star",
       "shield-check", "heart", "refresh".
       -------------------------------------------------------- */
    benefits: [
        {
            icon: "shield",
            title: "100% Natural",
            description: "Ingredientes botánicos puros sin químicos dañinos ni parabenos"
        },
        {
            icon: "droplet",
            title: "Hidratación Profunda",
            description: "Fórmulas que penetran y nutren tu piel desde el interior"
        },
        {
            icon: "star",
            title: "Resultados Visibles",
            description: "Mejora notable en textura, tono y luminosidad en semanas"
        },
        {
            icon: "shield-check",
            title: "Dermatológicamente Probado",
            description: "Testado clínicamente para todo tipo de pieles, incluso sensibles"
        },
        {
            icon: "heart",
            title: "Cruelty-Free",
            description: "Productos no testados en animales, certificado vegano"
        },
        {
            icon: "refresh",
            title: "Empaque Sostenible",
            description: "Envases reciclables y biodegradables para cuidar el planeta"
        }
    ],

    /* --------------------------------------------------------
       ENVÍOS, REGALOS Y GARANTÍA (EJEMPLO)
       Iconos disponibles: "truck", "gift", "clock".
       -------------------------------------------------------- */
    shippingFeatures: [
        {
            icon: "truck",
            title: "Envío Gratis",
            description: "En pedidos superiores a 50 €"
        },
        {
            icon: "gift",
            title: "Regalo Especial",
            description: "Muestra gratis en tu primer pedido"
        },
        {
            icon: "clock",
            title: "30 Días",
            description: "Garantía de devolución"
        }
    ],

    /* --------------------------------------------------------
       CATEGORÍAS
       El id debe coincidir con la propiedad "category" de cada
       producto. El orden se usa en las pestañas y en el pie.
       -------------------------------------------------------- */
    categories: [
        { id: "serum", label: "Sérums" },
        { id: "moisturizer", label: "Hidratantes" },
        { id: "cleanser", label: "Limpiadores" },
        { id: "mask", label: "Mascarillas" }
    ],

    /* --------------------------------------------------------
       PRODUCTOS Y PRECIOS (EJEMPLO)
       - id: identificador único (texto o número).
       - category: debe existir en "categories".
       - price: número sin símbolo de moneda.
       - image: ruta local dentro de "images/".
       - alt: texto alternativo descriptivo de la foto.
       -------------------------------------------------------- */
    products: [
        {
            id: "serum-rosa",
            name: "Sérum Facial de Rosa Mosqueta",
            category: "serum",
            price: 29.99,
            image: "images/serum_rosa.webp",
            alt: "Frasco cuentagotas de sérum sobre fondo melocotón"
        },
        {
            id: "crema-calendula",
            name: "Crema Hidratante de Caléndula",
            category: "moisturizer",
            price: 24.50,
            image: "images/crema_calendula.webp",
            alt: "Persona recibiendo un tratamiento facial con mascarilla y brocha"
        },
        {
            id: "limpiador-manzanilla",
            name: "Limpiador Suave de Manzanilla",
            category: "cleanser",
            price: 18.00,
            image: "images/limpiador_manzanilla.webp",
            alt: "Pipeta dejando caer unas gotas sobre la palma de la mano"
        },
        {
            id: "mascarilla-arcilla",
            name: "Mascarilla Purificante de Arcilla",
            category: "mask",
            price: 19.75,
            image: "images/mascarilla_arcilla.webp",
            alt: "Tubo de mascarilla con crema extendida sobre mármol blanco"
        },
        {
            id: "serum-ojos",
            name: "Sérum Contorno de Ojos",
            category: "serum",
            price: 35.99,
            image: "images/serum_ojos.webp",
            alt: "Cuentagotas con sérum amarillo sobre fondo gris"
        },
        {
            id: "crema-nocturna",
            name: "Hidratante Nocturna Regeneradora",
            category: "moisturizer",
            price: 32.00,
            image: "images/crema_nocturna.webp",
            alt: "Tarro abierto de crema hidratante sobre una roca"
        },
        {
            id: "aceite-limpiador",
            name: "Aceite Limpiador Profundo",
            category: "cleanser",
            price: 21.50,
            image: "images/aceite_limpiador.webp",
            alt: "Gotas de aceite dorado y líquido transparente en placas de laboratorio"
        },
        {
            id: "mascarilla-colageno",
            name: "Mascarilla de Colágeno Marino",
            category: "mask",
            price: 25.99,
            image: "images/mascarilla_colageno.webp",
            alt: "Texturas de gel rosa y espuma sobre fondo beige"
        }
    ],

    /* --------------------------------------------------------
       TESTIMONIOS (EJEMPLO)
       Sustitúyelos por opiniones reales de clientas. El avatar
       es siempre el SVG genérico indicado en "images.avatar".
       rating: número entero de 1 a 5.
       -------------------------------------------------------- */
    testimonials: [
        {
            name: "María González",
            role: "Clienta",
            product: "Sérum Facial de Rosa Mosqueta",
            rating: 5,
            quote: "El sérum iluminador ha transformado mi piel completamente. Noto una diferencia increíble en la textura y luminosidad. ¡100% recomendado!"
        },
        {
            name: "Ana Martínez",
            role: "Clienta",
            product: "Crema Hidratante de Caléndula",
            rating: 5,
            quote: "Productos naturales de verdad. Mi piel sensible nunca había estado tan bien. La crema hidratante es perfecta para el día a día."
        },
        {
            name: "Carmen Silva",
            role: "Clienta",
            product: "Aceite Limpiador Profundo",
            rating: 5,
            quote: "Me encanta que sean productos sostenibles y cruelty-free. La calidad es excepcional y los resultados se ven rápido."
        }
    ],

    /* --------------------------------------------------------
       AVISO DE CONTENIDO DE EJEMPLO
       Un único aviso discreto en el pie de página. Pon
       enabled: false cuando hayas sustituido todos los datos de
       ejemplo por los reales de tu tienda.
       -------------------------------------------------------- */
    demoNotice: {
        enabled: true,
        text: "Plantilla de demostración: los textos, cifras, testimonios, certificaciones, condiciones de envío y garantía, y los datos de contacto y redes son contenido de ejemplo. Edítalos en config.js."
    }
};
