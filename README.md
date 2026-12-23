# NaturaGlow · Plantilla de landing page para tiendas de cosméticos

> English version: [README.en.md](README.en.md)

Landing page estática (HTML, CSS y JavaScript vanilla, sin frameworks ni proceso de build) pensada para vender como plantilla a tiendas de cosmética natural. Incluye catálogo con filtros por categoría, carrito persistente, pedido por WhatsApp, formulario de suscripción validado, páginas legales de ejemplo, configuración centralizada en un solo archivo y animaciones/efectos al hacer scroll.

Repositorio: <https://github.com/websalwaysdone-art/NaturaGlow>

## Estructura del proyecto

```
.
├── index.html          Página principal
├── privacidad.html     Política de Privacidad (texto de ejemplo editable)
├── terminos.html       Términos y Condiciones (texto de ejemplo editable)
├── config.js           ÚNICO archivo de configuración de la tienda
├── script.js           Lógica: renderizado, carrito, WhatsApp, menú, etc.
├── index.css           Estilos y variables de color
├── images/
│   ├── hero.webp       Fondo de la portada
│   ├── avatar.svg      Avatar genérico de los testimonios
│   └── *.webp          Fotos de producto optimizadas
├── README.md           Este archivo (español)
└── README.en.md        Documentación en inglés
```

## Instalación y uso local

No requiere instalar dependencias ni compilar.

- **Opción rápida:** abre `index.html` con doble clic en tu navegador. Todo funciona directamente desde el sistema de archivos (incluido el carrito y las páginas legales).
- **Opción recomendada (servidor local):**

  ```bash
  # Con Python 3
  python -m http.server 8080

  # O con Node.js
  npx serve .
  ```

  Después abre `http://localhost:8080`.

> Las fuentes (Playfair Display e Inter) se cargan desde Google Fonts, por lo que la primera visita necesita conexión a internet. Si quieres funcionar sin conexión, descarga las fuentes y enlázalas en local.

## Cómo editar la configuración (`config.js`)

Todo lo personalizable está en `config.js`, dentro de `window.NATURAGLOW_CONFIG`. Guarda los cambios y recarga la página; no hay que compilar. Los textos se insertan con `textContent`, así que no se interpreta HTML dentro de ellos.

| Clave | Qué controla |
| --- | --- |
| `brand` | Nombre de la marca, descripción del pie y logo (`logo.image` o `logo.initial`). |
| `theme` | Colores de la web (se aplican como variables CSS). |
| `currency` | Moneda y formato regional (`code` ISO 4217 y `locale`). |
| `contact` | Email, teléfono y dirección. |
| `whatsapp` | Número (solo dígitos, formato internacional), textos del mensaje de pedido y mensaje de contacto. |
| `social` | Redes sociales (`label`, `icon`, `url`). Iconos: `instagram`, `facebook`, `twitter`. |
| `images` | Fondo del hero y avatar de testimonios. |
| `hero` | Etiqueta superior de la portada y cifras destacadas. |
| `stats` | Cifras de la sección de testimonios. |
| `benefits` | Tarjetas de beneficios y certificaciones. |
| `shippingFeatures` | Envío, regalo y garantía de la sección de contacto. |
| `categories` | Categorías de producto (`id` y `label`). |
| `products` | Catálogo: `id`, `name`, `category`, `price`, `image`, `alt`. |
| `testimonials` | Testimonios: `name`, `role`, `product`, `rating` (1-5), `quote`. |
| `demoNotice` | Aviso visible de contenido de ejemplo. |

### Contenido de ejemplo

Los testimonios, cifras, certificaciones, condiciones de envío, garantía, datos de contacto, redes, número de WhatsApp y productos incluidos son **contenido de ejemplo**. Están marcados con comentarios dentro de `config.js` y con un único aviso discreto en el pie de página.

Cuando hayas sustituido todos los datos por los reales de tu tienda, desactiva el aviso:

```js
demoNotice: {
    enabled: false,
    text: "..."
}
```

Las páginas `privacidad.html` y `terminos.html` contienen texto de ejemplo editable directamente en cada archivo. No constituyen asesoramiento legal: sustitúyelas por textos revisados para tu negocio.

### Logo

- Sin imagen: deja `brand.logo.image` vacío (`""`) y cambia `brand.logo.initial` (letra del círculo).
- Con imagen: coloca tu logo en `images/` e indica la ruta, por ejemplo `"images/logo.svg"`.

### Cambiar un producto

Añade, edita o elimina objetos en `products`. Cada producto necesita un `id` único, una `category` que exista en `categories`, un `price` numérico (sin símbolo de moneda), una ruta de imagen local y un texto alternativo descriptivo (`alt`). El orden de `categories` define las pestañas y los enlaces del pie de página.

## Carrito y pedido por WhatsApp

- El botón del carrito (icono de bolsa en la barra superior) abre un panel lateral.
- Permite añadir productos, cambiar cantidades con los botones `−` / `+` o escribiendo la cantidad, quitar productos, vaciar el carrito y ver el total.
- El carrito se guarda en `localStorage` del navegador con la clave `naturaglow_cart_v1`, por lo que se conserva al recargar. Si el almacenamiento no está disponible, funciona solo en memoria.
- El botón **Pedir por WhatsApp** abre `wa.me` con los productos, cantidades, subtotales y total ya escritos; el mensaje se codifica con `encodeURIComponent`. Si el carrito está vacío se muestra un aviso.
- Configura `whatsapp.number` con el número real en formato internacional y sin `+`, espacios ni guiones (por ejemplo `34600123456`). Si se deja vacío, se muestra un aviso al intentar pedir.

## Formulario de suscripción

El formulario **valida el correo en el navegador**, pero **no envía ni guarda datos**: al enviar un correo válido muestra un mensaje avisando de que el servicio no está conectado. No se simula ningún guardado.

Para conectarlo a un servicio real, edita el manejador de `setupNewsletter()` en `script.js` (bloque `form.addEventListener('submit', ...)`) y sustituye el mensaje final por el envío real. Algunas opciones:

- **Netlify Forms:** añade al `<form>` de `index.html` los atributos `name="suscripcion" method="POST" data-netlify="true"`, un campo oculto `<input type="hidden" name="form-name" value="suscripcion">` y quita `novalidate` si no necesitas la validación personalizada. Después, en `script.js`, envía el formulario con `fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })` y muestra el mensaje de éxito o error según la respuesta. Solo funciona en sitios desplegados en Netlify.
- **Formspree u otro servicio con endpoint:** crea un formulario en el servicio, copia el endpoint y envíalo así dentro del `submit`:

  ```js
  const respuesta = await fetch('https://formspree.io/f/TU_ID', {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
  });
  setStatus(respuesta.ok ? '¡Gracias! Te has suscrito.' : 'No se pudo completar la suscripción. Inténtalo de nuevo.', !respuesta.ok);
  if (respuesta.ok) form.reset();
  ```

- **Mailchimp u otro CRM:** consulta su documentación de formularios embebidos o API y envía los datos desde el mismo manejador.

Recuerda actualizar el texto de la política de privacidad si empiezas a recoger correos.

## Imágenes y licencias

Todas las imágenes están en local dentro de `images/`, optimizadas en WebP (salvo el avatar SVG). Las fotos de las clientas se sustituyeron por un avatar SVG genérico (`images/avatar.svg`), sin fotos de personas. El texto alternativo de cada imagen se define en `config.js` (`products[].alt` e `images.heroAlt`); el avatar es decorativo y usa `alt=""`.

| Archivo | Origen | Licencia / uso |
| --- | --- | --- |
| `images/hero.webp` | Imagen `fondo.jpg` aportada por el cliente desde su carpeta de Descargas y convertida a WebP (1920 px de ancho). | **Licencia no verificada.** Se incluye como material del cliente. Confirma que tienes derecho a usarla o sustitúyela por una imagen propia o con licencia libre. |
| `images/avatar.svg` | Creada para esta plantilla. | Uso libre dentro de la plantilla; sin restricciones adicionales. |
| `images/serum_rosa.webp`, `crema_calendula.webp`, `limpiador_manzanilla.webp`, `mascarilla_arcilla.webp`, `serum_ojos.webp`, `crema_nocturna.webp`, `aceite_limpiador.webp`, `mascarilla_colageno.webp` | Imágenes de producto aportadas por el cliente desde su carpeta de Descargas (una por producto, con el nombre del producto como nombre de archivo) y optimizadas a WebP. | **Licencia no verificada.** Confirma su procedencia y permisos o sustitúyelas por fotos propias antes de comercializar la plantilla. |

Recomendación: usa fotos propias o de bancos con licencia explícita (por ejemplo Unsplash, Pexels o Pixabay, revisando sus términos) y guarda una copia de la licencia de cada imagen.

## Publicar en Netlify

El proyecto es un sitio estático, sin comando de build.

1. Crea una cuenta en [Netlify](https://www.netlify.com/) e inicia sesión.
2. **Opción arrastrar y soltar:** entra en *Sites* → *Add new site* → *Deploy manually* y arrastra la carpeta del proyecto (la que contiene `index.html`). Netlify la publicará al instante.
3. **Opción Git:** sube el proyecto a un repositorio (GitHub, GitLab o Bitbucket), selecciona *Add new site* → *Import an existing project* y elige el repositorio. Deja **Build command** vacío y **Publish directory** en `.` (o `./`).
4. Cuando el sitio esté publicado, añade tu dominio personalizado en *Domain management* si lo necesitas.
5. Comprueba la URL pública: navegación, carga de imágenes, carrito, enlace de WhatsApp y enlaces legales.

> El formulario de suscripción solo guardará datos si lo conectas a un servicio (ver arriba). El pedido por WhatsApp no necesita backend.

## Animaciones y efectos

Todas las animaciones están hechas con CSS y JavaScript nativo (sin librerías):

- **Hero:** zoom lento y continuo del fondo, entrada escalonada del texto y destello del icono de la etiqueta.
- **Scroll:** barra de progreso bajo la barra de navegación, sombra de la navegación al bajar, enlace activo del menú según la sección visible y aparición suave (fade + subida) de encabezados, productos, beneficios, testimonios, cifras, CTA, newsletter y pie.
- **Contadores:** las cifras (`stats` y `hero.stats`) cuentan desde 0 hasta su valor al entrar en pantalla, conservando prefijos y sufijos como `%`, `k+` o decimales.
- **Microinteracciones:** elevación de tarjetas y botones, escala de iconos, desplazamiento de enlaces del pie, animación del contador del carrito al añadir y entrada deslizante del panel del carrito.
- **Botón «Volver arriba»:** aparece tras desplazarse y vuelve al inicio con desplazamiento suave, devolviendo el foco al logo.
- **Accesibilidad:** si el usuario tiene activado `prefers-reduced-motion`, las animaciones y transiciones se desactivan y todo el contenido se muestra directamente.

## Notas de accesibilidad y responsive

- Diseño revisado para 360 px, 768 px y 1280 px.
- Enlace "Saltar al contenido principal", foco visible en todos los controles, menú móvil con `aria-expanded`, cierre con `Escape` y clic fuera.
- El panel del carrito es un diálogo modal con foco atrapado, cierre con `Escape` y retorno del foco al botón del carrito.
- Colores ajustados para contraste AA y soporte de `prefers-reduced-motion`.
- Los mensajes de carrito, suscripción y notificaciones usan regiones `aria-live`.

## Pruebas manuales recomendadas

1. Abrir `index.html` directamente y comprobar que se ven productos, imágenes y estilos.
2. Probar el carrito: añadir, cambiar cantidades, quitar, vaciar y recargar la página (debe conservarse).
3. Pulsar **Pedir por WhatsApp** con productos y con el carrito vacío.
4. Enviar el formulario de suscripción con un correo vacío, inválido y válido.
5. Navegar con teclado (Tab, Shift+Tab, Enter, Escape) por el menú móvil y el carrito.
6. Revisar la web a 360, 768 y 1280 px y comprobar que no hay desplazamiento horizontal.
7. Abrir `privacidad.html` y `terminos.html` y verificar que el enlace de vuelta funciona.
8. Cambiar un color, un producto y el nombre de la marca en `config.js`, recargar y comprobar que se reflejan.
9. Desactivar `demoNotice.enabled` y verificar que el aviso desaparece.
