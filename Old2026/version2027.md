# Auditoría Técnica y de Seguridad — `oscardo.github.io` (Edición 2027)

## 1. Metadatos y alcance de la auditoría

- **Repositorio auditado:** `c:\Users\Usuario\Documents\GitHub\oscardo.github.io` (`https://oscardo.github.io/`)
- **Commit base (baseline):** `e05a873` (`update index`)
- **Alcance de archivos inspeccionados:**
  - Puntos de entrada HTML: `index.html`, `index-es.html`, `index-br.html`, `indexWithOutContact`, `google0bddd1fdb1ffb78a.html`
  - Hojas de estilo y scripts cliente: `style.css`, `css/*`, `js/*`
  - Backend legado y metadatos SEO: `mail/contact_me.php`, `robots.txt`, `sitemap.xml`, `README.md`
  - Activos y carpetas auxiliares: `uploads/*`, `images/*`, `CV/*`, `OldWebsite/*`
  - Artefactos locales no rastreados en el árbol de trabajo: `test.js` (0 bytes), `debug.log` (211 bytes)
- **Nota de preservación:** Durante la fase de prototipo bajo `newWeb/`, los archivos heredados en la raíz permanecen sin modificar; las acciones de eliminación descritas en la sección 6 aplican al momento de promover el prototipo elegido desde `newWeb/` a la raíz del sitio.

---

## 2. Primeras impresiones — Visual y UX

### 2.1 Plantilla comercial sin personalizar (`html.design` / `politics_version`)
- Las cuatro variantes HTML heredan directamente la clase `politics_version` de la plantilla:
  - `index.html:48`: `<body id="page-top" class="politics_version">`
  - `index-es.html:48`: `<body id="page-top" class="politics_version">`
  - `index-br.html:47`: `<body id="page-top" class="politics_version">`
  - `indexWithOutContact:36`: `<body id="page-top" class="politics_version">`
- `css/versions.css:6-237` conserva el índice y las reglas de 10 variantes de plantilla (`HOSTING VERSION`, `SEO VERSION`, `WATCH VERSION`, `APP VERSION`, `CLINIC VERSION`, `REAL ESTATE VERSION`, `POLITICS VERSION`, `BARBER VERSION`, `BUILDING VERSION`), con colores rojos/azules de campaña política (`#cd1713`, `#f44336`, `#076799`).
- El pie de página mantiene el crédito de la plantilla original (`index.html:543`, `index-es.html:623`, `index-br.html:625`, `indexWithOutContact:576`):
  ```html
  <br>Design By : <a target="_blank" href="https://html.design/">html design</a>
  ```
- El menú y la sección de servicios mantienen redacción genérica de agencia en plural (`About Us`, `Contact Us`, `"We offer 24/7 support"`, `"We have a team of experienced web designers"`, en `index.html:74, 91, 242, 260`), en contradicción con un portafolio personal.

### 2.2 Estructura HTML inválida y fallos de accesibilidad
- **Etiqueta `<head>` ausente:** En `index.html:2-47`, `index-es.html:2-47`, `index-br.html:2-46` e `indexWithOutContact:2-35`, el documento pasa directamente de `<html lang="en">` a `<meta charset="utf-8">` sin etiqueta de apertura `<head>`, aunque sí incluye el cierre `</head>`.
- **`<select>` directo dentro de `<ul>`:** El selector de idioma se inserta como hijo directo de `<ul class="navbar-nav text-uppercase ml-auto">` sin envolverlo en `<li>`, sin `<label>` accesible y con una primera opción vacía (`index.html:94-99`, `index-es.html:94-99`, `index-br.html:93-98`):
  ```html
  <select id="country-select">
      <option value=""></option>
      <option value="usa">&#x1F1FA;&#x1F1F8;</option>
      <option value="colombia">&#x1F1E8;&#x1F1F4;</option>
      <option value="brazil">&#x1F1E7;&#x1F1F7;</option>
  </select>
  ```
- **Bloqueo de zoom táctil:** `index.html:8`, `index-es.html:8`, `index-br.html:8` e `indexWithOutContact:8` fijan `maximum-scale=1.0, user-scalable=no`, impidiendo ampliar la página en dispositivos móviles.
- **Imágenes sin texto alternativo descriptivo:** El logotipo de navegación `<img class="img-fluid" src="images/logo.png" />` (`index.html:62`, `index-es.html:62`, `index-br.html:61`) y la imagen principal de perfil `<img src="uploads/about_04.jpg" alt="" ...>` (`index.html:194`) carecen de `alt` significativo; las seis tarjetas de portafolio usan `alt="Image"` genérico (`index.html:288-333`).
- **Error de sintaxis CSS:** `style.css:2388` contiene `line-height: 1 !important:` (dos puntos finales en lugar de punto y coma).

### 2.3 Activos faltantes, rutas frágiles e imágenes sin curar
- **Fondos CSS inexistentes:** `style.css:1395` solicita `background: url("uploads/code.jpg") no-repeat;` y `style.css:1416` solicita `background: url("uploads/design.jpg") no-repeat;`. Ninguno de estos dos archivos existe en `uploads/`.
- **Recurso y selector huérfanos en `css/flags.css`:** `css/flags.css:1-6` estiliza `#languageSelect` (el HTML usa `#country-select`) y referencia `background: url('flecha_select.png') no-repeat right center;`, archivo inexistente en `css/` o en la raíz.
- **Icono de mapa inexistente:** `js/map.js:24` referencia `icon: 'images/loaders/loader-realestate.gif'`, pero la carpeta `images/loaders/` no existe en el repositorio.
- **Rutas relativas `../../CV/...`:** `index.html:165-185`, `index-es.html:164-184` e `index-br.html:164-184` enlazan seis documentos mediante `../../CV/CV2025En.pdf`, `../../CV/CV2025Es.pdf`, `../../CV/CV2025En_Extended.pdf`, `../../CV/CV2025Es_Extended.pdf`, `../../CV/OrtizPinzonCVpt.pdf` y `../../CV/OrtizPinzonCoverLetter.pdf`. Aunque los navegadores recortan `../../` en el dominio raíz (`/`), la ruta falla al abrir localmente (`file://`) o si el sitio se aloja en una subruta.
- **Imagen de perfil y galería de plantilla:** `uploads/about_04.jpg` muestra marcas de recorte de editor visibles sobre la fotografía, y `uploads/gallery_img-01.jpg` a `gallery_img-06.jpg` (`index.html:288-333`) corresponden a maquetas genéricas de la plantilla sin títulos, enlaces ni relación con proyectos reales.

### 2.4 Preloader bloqueante y patrón de carrusel inadecuado
- `style.css:2391-2402` superpone `<div id="preloader">` en `position: fixed; z-index: 11000; display: block` cubriendo todo el viewport.
- `js/custom.js:84-87` intenta retirarlo con una API obsoleta y un encadenamiento erróneo:
  ```javascript
  $(window).load(function () {
    $("#preloader").on(500).fadeOut();
    $(".preloader").on(600).fadeOut("slow");
  });
  ```
  `$(window).load(...)` fue eliminado en jQuery 3 (solo funciona por depender de jQuery 1.12.4) y `.on(500)` no espera 500 ms (debería ser `.delay(500)`). Si un recurso externo como `email.min.js` o `fonts.googleapis.com` falla o se bloquea, la página queda tapada por el preloader.
- `js/custom.js:80` fuerza `.heading` a la altura completa de ventana (`$(window).height()`) con parallax (`parallaxie.js`) y `index.html:353-466` reutiliza el carrusel de testimonios (`owl-carousel`) para mostrar tanto experiencia laboral como listas de lenguajes y bases de datos.

---

## 3. Primeras impresiones — Contenido, SEO y localización

### 3.1 Cronología y perfil profesional desactualizados
- La entrada más reciente en la sección Experience (`index.html:356`, `index-es.html:355`, `index-br.html:357`) indica `GlobalHitss - Claro Colombia ... June, 2019-Present`, cuando esa etapa concluyó en marzo de 2025.
- Faltan por completo la trayectoria y credenciales del periodo 2021–2026:
  - Fundación y arquitectura en **NairuSoft S.A.S.** (jun 2025 – presente) y sus productos (**ImaginaUTS**, **Nairu**, **InfoVotaciones 2026**).
  - Rol en **SIAP** (ago – oct 2025, automatización con PIX RPA e integraciones C#/.NET).
  - Proyectos freelance internacionales (**PuertoRicoNHS.org**, **IER.ir**, **MiCasa**).
  - Posgrados y formación reciente: **MBA y Máster en Dirección de Proyectos** (ENEB, may 2024), **Diplomado en Emprendimiento** (UTS, nov 2026), **Especialización en Gestión y Seguridad de BD** (SENA, dic 2019), **Máster en Ingeniería de Software** (UNIR, nov 2018), certificaciones **SENA 2026**, **PIX Studio/Master**, **Ciberseguridad** y **Vue.js 3 / Firebase / MEVN**.
  - Docencia en **Fedesoft** (2016) y voluntariado en **Fundación Amar Huellitas** (2020–presente) y **TECHO** (2012–2015).

### 3.2 Redacción informal, profanidad y comentarios residuales en producción
- **Lenguaje inapropiado publicado:** `index.html:476`, `index-br.html:552` e `indexWithOutContact:507` muestran en el encabezado del formulario de contacto:
  ```html
  <p>If you need know more, write me a message, for suggest, congrats, f*ck comment, or any words this is way</p>
  ```
- **Errores gramaticales y de estilo:**
  - `index.html:109` (`index-br.html:108`): `"this is my first website in english, to be welcome here, <br>I'm a Colombian man that be believe in this, <br>what dreams awake and has faith."`
  - `index.html:121` (`index-es.html:121`, `index-br.html:120`): `"Twiter: @Oscardo"` (error ortográfico y marca antigua).
  - `index.html:160` (`index-es.html:160`, `index-br.html:159`): `"This is get out of LinkedIn, but a more person that profile de LkIn you need knows me! welcome!!"` / `"Esto es salir de LinkedIn, pero una persona más que el perfil de LkIn que necesitas me conoce! ¡Bienvenido!!"`.
  - `index.html:205, 215, 251, 271`: construcciones incorrectas (`"in those are in their proyects"`, `"Is a challenging"`, `"or Need help"`, `"Is a valuable tool"`).
- **Comentarios HTML y contenido de ejemplo oculto:** `index.html:189` conserva `<!--sin pruebas-->` y `index.html:85-89` (así como `index-es.html:85-89` e `index-br.html:84-88`) mantiene comentado el enlace `Blog` en la barra de navegación. Además, `index-es.html:471-544` e `index-br.html:473-546` conservan bloques completos de un blog ficticio en latín (`"Quisque auctor lectus interdum nisl accumsan venenatis"`, `"Etiam materials ut mollis tellus"`) comentados en el HTML servido.

### 3.3 Implementación rota de multi-idioma (`ES` / `EN` / `PT`)
- **Declaración `lang` incorrecta:** `index-es.html:2` y `index-br.html:2` declaran `<html lang="en">` y `<meta name="description" content="Website for Oscardo">` (`line 13`) en inglés.
- **Traducción parcial en `index-es.html`:** Conserva en inglés elementos visibles de navegación, secciones y formulario: `Home` (`71`), `Portfolio` (`80`, `269`), `January 2020-December 2020` (`368`), `Databases` (`419`), `Languages` (`431`), `International Certifications` (`443`), `Frameworks and tools` (`455`), `All Rights Reserved` (`622`), y todos los placeholders y botón del formulario (`Your Name`, `Your Email`, `Your Phone`, `Your Message`, `Send Message` en `574-595`). Además mezcla idiomas dentro de una misma línea (`index-es.html:432`: `English (Intermediate), portugués (Fluent), italiano (Basic) y español (Native)`).
- **Versión portuguesa (`index-br.html`) sin traducir:** Todo el contenido visible desde `index-br.html:70` hasta `index-br.html:625` está en inglés sin traducir al portugués.
- **Divergencia funcional entre idiomas:** `index.html` envía el formulario con `emailjs.send(...)` (`625`), mientras `index-es.html:570` e `index-br.html:572` mantienen el `<form action="https://docs.google.com/forms/.../viewform?usp=sf_link">` y un bloque `<script>` que oculta los controles con `.fadeOut(2000)` (`index-es.html:676-680`, `index-br.html:678-682`).
- **Selector por banderas de país:** `index.html:94-99` asocia idiomas a países (`usa`, `colombia`, `brazil`) mediante un `<select>` con redirecciones `window.location.href` (`index.html:600-606`), sin persistencia de preferencia ni estado inicial consistente.

### 3.4 Anomalías de SEO (`robots.txt` y `sitemap.xml`)
- **`robots.txt` mal configurado:**
  - `robots.txt:2-6` impone `Crawl-delay: 3600` (1 hora entre solicitudes) para `bingbot` y `Googlebot`. Googlebot ignora `Crawl-delay`, mientras Bingbot y otros rastreadores pueden reducir la indexación.
  - `robots.txt:5-47` repite tres bloques separados para `User-agent: Googlebot` (`lines 5, 9, 46`) y repite diez veces la directiva `Disallow: /*.docx$`.
- **`sitemap.xml` desactualizado:**
  - `sitemap.xml:10-29` tiene fecha `2023-08-22T01:43:57+00:00`, omite `index-es.html` e `index-br.html` y solo lista la URL raíz junto con tres archivos antiguos (`CV/OrtizPinzonCVen.pdf`, `CV/OrtizPinzonCVes.pdf`, `CV/OrtizPinzonCVpt.pdf`) en lugar de `CV/CV2025En.pdf` y `CV/CV2025Es.pdf`.

---

## 4. Inventario de elementos y dependencias desactualizadas

| Elemento / Archivo | Versión o estado | Ubicación exacta | Observación técnica |
| :--- | :--- | :--- | :--- |
| **jQuery** (empaquetado) | `v1.12.4` (EOL) | `js/all.js:5` | Rama 1.x sin soporte oficial desde 2019; sujeta a CVEs de XSS (`CVE-2015-9251`, `CVE-2019-11358`, `CVE-2020-11022`, `CVE-2020-11023`). |
| **jQuery** (huérfano) | `v3.7.0` (sin uso) | `js/jquery.js:1`, `index-es.html:673` | Existe en `js/jquery.js` pero ninguna página HTML lo carga; en `index-es.html:673` aparece comentado por CDN. |
| **Bootstrap** | `v4.1.1` (2018) | `js/all.js:13`, `css/bootstrap.min.css` | Versión antigua de Bootstrap 4 con vulnerabilidades conocidas de XSS en componentes `tooltip`/`popover` en 4.1.x. |
| **prettyPhoto** | `v3.1.6` (abandonado) | `js/all.js:62`, `js/jquery.prettyPhoto.js:5`, `css/prettyPhoto.css` | Proyecto sin mantenimiento; manipula `location.href` y escribe HTML en el DOM mediante `.innerHTML`. |
| **Owl Carousel** | `v2.1.0` (2016) | `js/owl.carousel.js:2`, `css/owl.carousel.css` | Dependencia acoplada a jQuery heredado y sin mantenimiento activo. |
| **Modernizr** | `v2.8.3` (2014) | `js/modernizr.js:1`, `index.html:34` | Incluye `yepnope` y detecciones obsoletas para navegadores heredados. |
| **Isotope** | `v3.0.4` (2017) | `js/isotope.min.js:2-8` | Incluye aviso `Licensed GPLv3 for open source use or Isotope Commercial License` sin archivo de licencia comercial declarado. |
| **Font Awesome** | `v4.6.3` (2016) | `css/font-awesome.min.css:2`, `css/font-awesome.css` | Fuentes de iconos antiguas con formatos `.eot` y dependencias heredadas. |
| **Polyfills IE < 9** | `html5shiv 3.7.0`, `respond 1.4.2` | `index.html:36-39`, `index-es.html:36-39`, `index-br.html:36-39` | Comentarios condicionales para IE8/IE7 apuntando a `oss.maxcdn.com` sin SRI. |
| **Validación / mailer muertos** | `jqBootstrapValidation v1.3.6` + `contact_me.js` | `js/jqBootstrapValidation.js:4`, `js/contact_me.js:3, 23`, `index.html:587-588` | Buscan `#contactForm` y `mail/contact_me.php`, que ya no coinciden con `#gform` en `index.html`, `index-es.html` e `index-br.html`. |
| **Compilación Angular antigua** | Angular 6/7 (2018–2019) | `OldWebsite/index.html`, `OldWebsite/main.*.js`, `OldWebsite/polyfills.*.js` | Sitio anterior completo conservado en la raíz pública junto con `svg4everybody.min.js`. |
| **Duplicado legado** | HTML sin selector de idioma | `indexWithOutContact` | Variante anterior rastreada en git (`e05a873`) que aún apunta a `#contactForm` (`line 526`). |
| **Artefactos locales no rastreados** | Basura de trabajo | `test.js` (0 bytes), `debug.log` (211 bytes) | `debug.log` contiene errores de GPU/DNS de Chromium; `test.js` está vacío. |

---

## 5. Hallazgos de seguridad y vectores de ataque o abuso

### S1 — Exposición de identificadores de EmailJS y abuso de cuota / suplantación
- **Evidencia:**
  - `index.html:41-45`:
    ```html
    <script src="https://cdn.emailjs.com/dist/email.min.js"></script>
    <script>
        (function() {
            emailjs.init("W4fr_nrgBJy8iu52N"); // Reemplaza con tu User ID de EmailJS
        })();
    </script>
    ```
  - `index.html:625`: `emailjs.send("Gmail", "template_d7xwjaf", templateParams)`
  - También inicializado en `index-es.html:41-45` e `index-br.html:40-44`.
- **Vector de ataque y riesgo:** Aunque EmailJS diseña el `User ID` como identificador público de cliente, exponer en texto plano `W4fr_nrgBJy8iu52N` junto con el `Service ID` (`Gmail`) y el `Template ID` (`template_d7xwjaf`) sin protección anti-bot (CAPTCHA) ni validación de servidor permite que cualquier script automatizado invoque la API REST de EmailJS con `name`, `email`, `phone` y `message` arbitrarios. Esto permite agotar la cuota gratuita de envíos, inundar la bandeja del propietario con spam o enviar correos con contenido malicioso a través de la plantilla vinculada a su cuenta de Gmail si la plantilla utiliza el campo `email` como `Reply-To` o destinatario dinámico.

### S2 — Recursos externos sin Subresource Integrity (SRI) y ausencia de CSP
- **Evidencia:**
  - `index.html:37-41` (`index-es.html:37-41`, `index-br.html:37-40`):
    - `https://oss.maxcdn.com/libs/html5shiv/3.7.0/html5shiv.js`
    - `https://oss.maxcdn.com/libs/respond.js/1.4.2/respond.min.js`
    - `https://cdn.emailjs.com/dist/email.min.js` (además sin versión fijada en la URL)
  - `style.css:9`: `@import url('https://fonts.googleapis.com/css?family=Roboto+Mono:300,400,500,700');`
  - Ningún archivo HTML define `<meta http-equiv="Content-Security-Policy" ...>`.
- **Vector de ataque y riesgo:** Sin atributos `integrity` ni `crossorigin`, el navegador ejecuta cualquier payload devuelto por `cdn.emailjs.com` (u otro origen externo). Un compromiso de CDN, secuestro de dominio o actualización maliciosa en la URL no versionada `dist/email.min.js` otorga ejecución arbitraria de JavaScript en el contexto de `oscardo.github.io`, sin mitigación por `Content-Security-Policy`.

### S3 — Librerías cliente con vulnerabilidades conocidas y sumideros DOM XSS
- **Evidencia:**
  - `js/all.js:5`: jQuery `v1.12.4` (vulnerable a `CVE-2015-9251`, `CVE-2019-11358`, `CVE-2020-11022`, `CVE-2020-11023` por evaluación de scripts y reescritura insegura en `htmlPrefilter`).
  - `js/jquery.prettyPhoto.js:7` (y `js/all.js:62`): lee `location.href` para extraer el fragmento `#prettyPhoto` vía `decodeURI(...)` y reinyecta contenido HTML en el DOM mediante `.innerHTML` (`$pp_pic_holder.find("#pp_full_res")[0].innerHTML = ...` y `.html(unescape(pp_descriptions[set_position]))`), además de incluir URLs `http://platform.twitter.com/widgets.js` en `social_tools`.
  - `js/custom.js:146`:
    ```javascript
    document.getElementById('message').innerHTML = data;
    ```
- **Vector de ataque y riesgo:** Si se manipulan parámetros o respuestas devueltas al contenedor `#message` o fragmentos `#prettyPhoto` / atributos consumidos por `prettyPhoto`, el uso de `.innerHTML` y `.html()` junto con jQuery `1.12.4` convierte datos no confiables en ejecución de código HTML/JS en el navegador de la víctima.

### S4 — Script PHP de contacto inoperante en GitHub Pages y exposición de código/correo
- **Evidencia:**
  - `mail/contact_me.php:1-26` (invocado por `js/contact_me.js:23` mediante `url: "././mail/contact_me.php"`):
    ```php
    $to = 'oscardo.ortiz@gmail.com';
    ...
    $headers = "From: noreply@yourdomain.com\n";
    $headers .= "Reply-To: $email_address";
    mail($to,$email_subject,$email_body,$headers);
    ```
- **Vector de ataque y riesgo:** GitHub Pages es un alojamiento estrictamente estático que no ejecuta PHP; las peticiones `POST` fallan y las peticiones `GET https://oscardo.github.io/mail/contact_me.php` exponen el código fuente PHP y la dirección `oscardo.ortiz@gmail.com`. Además, si este archivo se reutilizara en un servidor con PHP, carece de token CSRF, limitación de tasa y validación de saltos de línea (`\r`, `\n`) en `$email_address` (al aplicar `strip_tags(htmlspecialchars(...))` en la línea 14 pero no filtrar caracteres de control antes de concatenar en `Reply-To`), permitiendo abuso como relay de spam o inyección de cabeceras SMTP.

### S5 — Reverse Tabnabbing (`target="_blank"` sin `rel="noopener noreferrer"`)
- **Evidencia:**
  - `index.html:165, 168, 173, 176, 181, 184, 543`
  - `index-es.html:164, 167, 172, 175, 180, 183, 570, 623`
  - `index-br.html:164, 167, 172, 175, 180, 183, 572, 625`
  - `indexWithOutContact:576`
- **Vector de ataque y riesgo:** Ninguno de los enlaces externos (`https://html.design/`, `docs.google.com/forms/...`) ni los enlaces a PDFs con `target="_blank"` incluye `rel="noopener noreferrer"`. En navegadores o configuraciones donde `window.opener` permanezca accesible, la pestaña abierta puede redirigir la pestaña de origen hacia una página de suplantación (phishing) o leer parte de su contexto de navegación.

### S6 — Exposición de PII y archivos internos/editables en repositorio público
- **Evidencia:**
  - `index.html:557-576` (`index-es.html:637-656`, `index-br.html:637-656`, `indexWithOutContact:590-609`):
    ```javascript
    var fecha1 = new Date('1983-11-03T16:00:00-05:00'); // -5 GMT
    ...
    console.log(`${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos.`);
    ```
  - Documentos Word editables publicados en el repositorio: `CV/OrtizPinzonCVen.docx`, `CV/OrtizPinzonCVes.docx`, `CV/OrtizPinzonCVpt.docx`, `CV/OrtizPinzonCoverLetter.docx`, `CV/OrtizPinzonCoverLetter2.docx`, `CV/OrtizPinzonCoverLetter3.docx`, `OldWebsite/Colombia.docx`, `OldWebsite/assets/archivos/CVOscarOrtiz.docx`.
  - `robots.txt:11, 15, 19, 23, 27, 31, 35, 39, 43, 47`: declara `Disallow: /*.docx$`.
  - `uploads/text.txt` (223,411 bytes): archivo público de estudio personal de inglés (`2-BEGINNER`, `Unidad1 Times and days`).
- **Vector de ataque y riesgo:** Publicar la fecha y hora exacta de nacimiento (`1983-11-03T16:00:00-05:00`) facilita ataques de ingeniería social y recuperación fraudulenta de cuentas basadas en fecha de nacimiento. Los archivos `.docx` en un repositorio público de GitHub Pages se descargan libremente vía HTTPS (y `Disallow: /*.docx$` en `robots.txt` actúa como pista pública de su existencia, no como control de acceso), pudiendo contener metadatos de usuario, rutas locales del equipo y revisiones previas.

### S7 — Manejadores inline frágiles y endpoint de Google Forms inconsistente
- **Evidencia:**
  - `index.html:521`: `<iframe name="hidden_iframe" id="hidden_iframe" style="display:none;" onload="if(submitted) {}"></iframe>` sin declarar `var submitted = false;` en `index.html` (sí está declarado en `index-es.html:674` e `index-br.html:676`).
  - `index-es.html:570` e `index-br.html:572`: `action="https://docs.google.com/forms/d/e/1FAIpQLSeNpE1eRbnuQ5hssS8ci5oW7b_7CRORnWi0ajVPao3Ew9pp9Q/viewform?usp=sf_link"`, combinado con `$('#gform *').fadeOut(2000)` (`index-es.html:677`, `index-br.html:679`).
- **Vector de ataque y riesgo:** `onload="if(submitted) {}"` lanza `ReferenceError: submitted is not defined` en `index.html` y depende de scripts inline (incompatibles con una CSP estricta). En `index-es.html` e `index-br.html`, el formulario apunta al endpoint interactivo `viewform` en lugar de `formResponse`, exponiendo el ID público del formulario y simulando un envío exitoso en pantalla aunque los campos desaparezcan antes de confirmarse el registro.

---

## 6. Remediación aplicada en `newWeb/` (2027) y checklist de limpieza del repositorio

### 6.1 Correspondencia de mitigaciones en los prototipos 2027 (`newWeb/`)

Se construyó en `newWeb/` un comparador (`newWeb/index.html`) con **3 prototipos visuales** que retoman los elementos distintivos de la página principal (`OscardO`, banner, ondas SVG, titular rotativo, descargas de CV, 6 servicios, portafolio filtrable, trayectoria y contacto), actualizados al CV 2026 y con las siguientes mitigaciones:
- **Estilo 1 (`estilo-1-dark-architect.html`):** *Midnight Cyber Architect* (evolución directa del banner oscuro y ondas SVG `#clouds` con glassmorphism).
- **Estilo 2 (`estilo-2-editorial-executive.html`):** *Editorial Ejecutivo Suizo* (claro/corporativo B2B depurado de `politics_version`).
- **Estilo 3 (`estilo-3-bento-studio.html`):** *Modern Bento & Studio* (tarjetas modulares con alternancia Claro/Oscuro y modal nativo `<dialog>`).

| Hallazgo heredado | Mitigación implementada en `newWeb/` |
| :--- | :--- |
| **S1 / S4 / S7** (EmailJS expuesto, PHP muerto, Google Forms roto, `onload` inline) | Eliminación total de EmailJS, `contact_me.php`, `contact_me.js`, `jqBootstrapValidation.js`, Google Forms y `hidden_iframe`. El formulario estático genera un enlace `mailto:oscardo2000@gmail.com` con `encodeURIComponent`, validación accesible vía `aria-live="polite"` y copia al portapapeles sin dependencias externas. |
| **S2** (CDN sin SRI, Google Fonts externo, sin CSP) | Cero scripts u hojas de estilo externos; tipografía del sistema autohospedada en CSS y `<meta http-equiv="Content-Security-Policy">` estricta (`default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; base-uri 'self'; form-action mailto:; object-src 'none';`), sin CSS ni JS inline. |
| **S3** (jQuery 1.12.4, Bootstrap 4.1.1, prettyPhoto 3.1.6, `innerHTML`) | Cero librerías heredadas (`newWeb/` usa JavaScript vanilla ES6+); toda actualización de idioma, renderizado dinámico y validación usa exclusivamente `createElement`, `textContent` y `setAttribute(...)`. |
| **S5** (`target="_blank"` sin `rel`) | Todos los enlaces externos con `target="_blank"` incluyen `rel="noopener noreferrer"`. |
| **S6** (Fecha de nacimiento `1983-11-03`, `.docx`, `text.txt`) | Eliminado el contador de nacimiento en footer y `console.log`; sustituido por contador de trayectoria profesional desde 2008 y reloj Bogotá (`UTC-5`), con enlaces relativos limpios `../CV/...` y `@media print` integrado. |
| **Visual / UX / i18n / SEO** (`politics_version`, `<head>` faltante, `user-scalable=no`, activos rotos, `index-br.html` en inglés) | HTML5 semántico válido, zoom habilitado, rutas relativas `./assets/...`, retrato real (`CV/fotoMia.png` -> `newWeb/assets/img/oscar-portrait.png`), banner original (`hero-banner.jpg`), logo `OscardO`, contenido actualizado al CV 2026 con edición **2027**, y diccionario completo `es` / `en` / `pt` con actualización de `<html lang>`. |

### 6.2 Checklist de limpieza al promover un prototipo de `newWeb/` a la raíz del repositorio

Cuando se elija uno de los tres estilos de `newWeb/` y se decida reemplazar el sitio heredado de la raíz, ejecutar la siguiente limpieza en el repositorio:

1. **Promover el prototipo elegido de `newWeb/` a la raíz** (copiando el HTML seleccionado como `/index.html`, `newWeb/assets/` como `/assets/` y ajustando las rutas de descarga de `/CV/...` de `../CV/` a `./CV/`).
2. **Eliminar librerías, estilos, mailer PHP y sitio antiguo rastreados en git:**
   ```powershell
   git rm -r css/ js/ mail/ OldWebsite/
   git rm style.css indexWithOutContact uploads/text.txt
   git rm CV/OrtizPinzonCVen.docx CV/OrtizPinzonCVes.docx CV/OrtizPinzonCVpt.docx CV/OrtizPinzonCoverLetter.docx CV/OrtizPinzonCoverLetter2.docx CV/OrtizPinzonCoverLetter3.docx
   ```
3. **Retirar o redirigir las variantes de idioma obsoletas** (`index-es.html`, `index-br.html`) y depurar imágenes heredadas sin uso en `uploads/` (`about_04.jpg`, `about_04_old.jpg`, `blog-*.jpg`, `gallery_img-*.jpg`, `testi_*.png`) e `images/prettyPhoto/` / `images/flags/` una vez confirmada la migración.
4. **Eliminar artefactos locales no rastreados y prevenir su regreso:**
   ```powershell
   Remove-Item test.js, debug.log
   ```
   Añadir `debug.log` y directorios temporales de navegador a `.gitignore`.
5. **Corregir `robots.txt` y `sitemap.xml`:**
   - Eliminar `Crawl-delay: 3600`, los bloques duplicados de `Googlebot` y las reglas `Disallow: /*.docx$` de `robots.txt`.
   - Regenerar `sitemap.xml` apuntando únicamente a las URLs activas en producción (y a los PDFs vigentes si se decide conservar alguno público, con `lastmod` actualizado).
6. **Revocar/rotar credenciales externas heredadas:** Desactivar o restringir por dominio en el panel de EmailJS el servicio/plantilla asociados a `W4fr_nrgBJy8iu52N` (`Gmail` / `template_d7xwjaf`) y cerrar o archivar el formulario público de Google Forms (`1FAIpQLSeNpE1eRbnuQ5hssS8ci5oW7b_7CRORnWi0ajVPao3Ew9pp9Q`) para evitar abuso residual desde copias cacheadas.
