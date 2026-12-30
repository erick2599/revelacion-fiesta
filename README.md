# 🧸 Gender Reveal · Ositos tiernos

Aplicación web completa para una fiesta de **revelación de género** con temática de ositos tiernos en azul pastel y rosa empolvado.

Funciona en dos momentos:

1. **Invitación digital interactiva con música** (`/`): se comparte por WhatsApp días antes para que los invitados voten desde ya.
2. **Tablero de resultados en tiempo real** (`/resultados`): se proyecta en pantalla panorámica durante la fiesta y se actualiza al instante con Cloud Firestore.

---

## ✨ Lo que incluye

### Invitación (`/`)

- **Sobre digital cerrado** con el mensaje *"Tenemos una sorpresa muy especial..."* y botón **"Abrir Invitación"**.
- Al abrir: animación 3D del sobre, la carta sale, se lanza **confeti pastel con estrellas y corazones**, y empieza **`/musica.mp3` en bucle** con fundido suave.
- Botón flotante **🔊 / 🔇** (arriba a la derecha) para pausar o reanudar la música.
- **Hero** con frase emotiva, nombres de los papás e ilustraciones SVG originales de dos ositos con globos, estrellas y corazones.
- **Tarjeta de detalles**:
  - Cuenta regresiva en vivo (días, horas, minutos y segundos).
  - Fecha, hora y lugar.
  - Botones **"Ver ubicación en Google Maps"** y **"Agendar en Google Calendar"**.
  - Código de vestimenta con círculos azul y rosa.
  - Apartado **"Dinámica de Regalos"** que explica que al votar descubrirán qué detallito llevar para el bebé.
- **Votación "¡Haz tu apuesta!"**:
  - Tarjetas grandes e interactivas de **Team Niño** (azul) y **Team Niña** (rosa), con brillo, elevación e indicador al seleccionar.
  - Cada tarjeta muestra la misión de regalo del equipo: **🧸 Misión: Traer pañales (Pampers)** para Team Niño y **🎀 Misión: Traer toallitas húmedas** para Team Niña.
  - Inputs obligatorios de **Nombre** y **Apellido**; la primera letra de cada palabra se normaliza a mayúscula (ej. `jUAN   carlos` → `Juan Carlos`).
  - **Sin votos duplicados:** antes de llamar a `addDoc` se comparan nombre y apellido normalizados (trim + minúsculas). Si la persona ya votó, no se crea otro documento: se recupera su voto original, se guarda en `localStorage` y se muestra su pase con el mensaje **"¡Ya teníamos registrado tu voto!"**.
  - Guarda el voto en Firestore (`votos`) y un flag en `localStorage`.
- **Pase de invitado** tipo boleto, pensado para captura de pantalla:
  - *"¡Voto registrado, [Nombre] [Apellido]! Eres oficialmente Team Niño / Team Niña"*.
  - Recuadro destacado con borde punteado que muestra dinámicamente la misión de regalo según el equipo votado.
  - Tarjeta destacada del **Álbum Compartido de Google Fotos** con el botón **"📸 Subir fotos y videos de la fiesta"**.
  - Botón discreto **"Registrar el voto de otro acompañante"** para familias que comparten celular.
- Metadatos **Open Graph / Twitter Card** con el título *"Revelación de Género — Erick & Krissia"* y la descripción *"Domingo 17 de enero, 3:30 PM • ¡Entra a nuestra invitación, descubre tu misión y deja tu voto!"*, más la imagen `public/og-image.png` (1200×630) optimizada para WhatsApp.

### Tablero en vivo (`/resultados`)

- Pensado para **16:9** (TV, monitor o proyector). En móvil también es totalmente responsive.
- **Gráfica de dona animada** con `recharts`: porcentajes, conteo exacto de votos y total en el centro.
- **Listas en tiempo real** con nombres y apellidos de quienes votaron por cada equipo, usando `onSnapshot` de Firestore.
- **Código QR dinámico** con `qrcode.react` que apunta a `/` para que quienes no votaron puedan escanearlo en la fiesta.
- **Controles de proyección**:
  - **Ocultar / mostrar nombres**: deja la gráfica más grande y el QR en formato destacado.
  - **Modo presentación**: oculta listas y QR y deja solo la gráfica gigante con los porcentajes a los lados. Se sale con el botón o con `Escape`.
  - **Pantalla completa** usando la Fullscreen API del navegador.
- **Revelación Final manual (no guarda nada en Firestore):**
  - Botones discretos **Revelar Azul 💙** y **Revelar Rosa 💗** en la barra superior, junto a **Modo presentación**.
  - **Azul:** confeti continuo durante 5 segundos desde ambos lados de la pantalla en tonos azules (`#60A5FA`, `#3B82F6`, `#93C5FD`, `#FFFFFF`), audio `/audios/azul.mp3` y overlay gigante con el osito azul: **"¡Es un Niño! 💙"**.
  - **Rosa:** confeti continuo durante 5 segundos desde ambos lados en tonos rosas (`#F472B6`, `#EC4899`, `#F9A8D4`, `#FFFFFF`), audio `/audios/rosa.mp3` y overlay gigante con la osita rosa: **"¡Es una Niña! 💗"**.
  - Dentro del anuncio hay un botón **"🎉 Más confeti"** para relanzar una tanda extra y un botón **X** (también `Escape` o "Volver a la gráfica") para cerrar y regresar al tablero.
  - El objeto `Audio` se guarda en un `useRef`: al cerrar o iniciar otra revelación, el audio anterior se detiene con `pause()` y `currentTime = 0` para que nunca se encimen.
  - Los audios están en `public/audios/azul.mp3` y `public/audios/rosa.mp3`; puedes reemplazarlos por los tuyos manteniendo esos nombres.
- Indicador de conexión (`En vivo`, `Conectando`, `Sin conexión`) y aviso visible si Firestore devuelve un error de permisos o red.

### Modo demo local (sin credenciales)

Si Firebase no está configurado (o las variables aún tienen valores de ejemplo), la app funciona en **modo demo**:

- Los votos se guardan en `localStorage` y se sincronizan entre pestañas del mismo navegador con el evento `storage`.
- Así puedes previsualizar toda la experiencia con `npm run dev` antes de crear tu proyecto de Firebase.
- En el pie de la invitación y en el tablero aparece un aviso discreto de que estás en modo demo.

> En producción debes configurar Firebase para que los votos se compartan entre todos los dispositivos.

---

## 🛠️ Stack técnico

| Tecnología | Uso |
| --- | --- |
| **Next.js 15** (App Router) + **React 19** + **TypeScript** | Framework y tipado estricto |
| **Tailwind CSS 3** | Estilos utilitarios y paleta personalizada |
| **Framer Motion 12** | Sobre animado, transiciones, confeti lógico y listas |
| **Firebase 11** (Cloud Firestore) | Colección `votos` en tiempo real con `onSnapshot` |
| **Recharts 3** | Gráfica de pastel / dona animada |
| **qrcode.react 4** | Código QR dinámico |
| **lucide-react** | Iconografía |
| **canvas-confetti** | Confeti pastel con formas vectoriales |
| **next/font/google** | Playfair Display, Great Vibes y Plus Jakarta Sans |
| **sharp** + Chrome/Edge headless | Generación de `og-image.png` y `apple-touch-icon.png` |
| **lamejs** | Síntesis y codificación de la música original (`musica.mp3`) |

---

## 🚀 Inicio rápido

Requisitos: **Node.js 20 o superior** y npm.

```bash
# 1. Instalar dependencias
npm install

# 2. Crear tu archivo de entorno local a partir del ejemplo
#    Windows (PowerShell):
Copy-Item .env.example .env.local
#    macOS / Linux:
# cp .env.example .env.local
# Luego edita .env.local con tus credenciales reales.

# 3. Arrancar en desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Sin credenciales de Firebase verás el modo demo local.

```bash
npm run build     # Build de producción
npm run start     # Servir el build de producción
npm run typecheck # Verificación de TypeScript
```

---

## 🔑 Variables de entorno

Archivos de ejemplo: **`.env.example`** y **`.env.local.example`** (mismo contenido). Copia uno como `.env.local`; nunca subas `.env.local` al repositorio.

```dotenv
# Firebase (Project Settings → General → Your apps → Web app)
NEXT_PUBLIC_FIREBASE_API_KEY=tu-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu-proyecto
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu-proyecto.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=000000000000
NEXT_PUBLIC_FIREBASE_APP_ID=1:000000000000:web:xxxxxxxxxxxxxxxxxxxxxx

# Álbum compartido de Google Fotos
NEXT_PUBLIC_GOOGLE_PHOTOS_URL=https://photos.app.goo.gl/uWowMqkZDqLU4inV8

# URL pública del sitio (Open Graph / WhatsApp)
NEXT_PUBLIC_SITE_URL=https://tu-dominio.vercel.app
```

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Sí (para producción) | Web API Key de la app web de Firebase |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Recomendada | Dominio de autenticación de Firebase |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Sí | ID del proyecto de Firebase |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Recomendada | Bucket de almacenamiento |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Recomendada | Sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Sí | App ID de la app web |
| `NEXT_PUBLIC_GOOGLE_PHOTOS_URL` | Recomendada | Enlace para compartir el álbum (con permiso para agregar fotos) |
| `NEXT_PUBLIC_SITE_URL` | Recomendada en producción | Dominio público para `metadataBase` y vista previa en WhatsApp |

> La configuración de Firebase Web es pública por diseño; la protección real de los datos está en las **reglas de seguridad** de Firestore. No uses claves privadas ni `serviceAccount` en el frontend.

---

## 🔥 Configurar Firebase paso a paso

### 1. Crear el proyecto

1. Entra a [console.firebase.google.com](https://console.firebase.google.com/) y crea un proyecto.
2. En **Compilación → Firestore Database**, crea una base de datos en modo producción y elige la región más cercana a tus invitados.
3. En **Configuración del proyecto → General → Tus apps**, agrega una app web (`</>`).
4. Copia los valores de `firebaseConfig` a tu `.env.local`.

### 2. Publicar las reglas de seguridad

El archivo [`firestore.rules`](firestore.rules) permite leer y crear en `votos`, valida los campos y bloquea `update`/`delete`:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /votos/{votoId} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['nombre','apellido','eleccion','createdAt'])
        && request.resource.data.keys().hasAll(['nombre','apellido','eleccion','createdAt'])
        && request.resource.data.nombre is string
        && request.resource.data.nombre.trim().size() >= 1
        && request.resource.data.nombre.trim().size() <= 40
        && request.resource.data.apellido is string
        && request.resource.data.apellido.trim().size() >= 1
        && request.resource.data.apellido.trim().size() <= 40
        && request.resource.data.eleccion in ['nino', 'nina']
        && request.resource.data.createdAt is timestamp
        && request.resource.data.createdAt == request.time;
      allow update, delete: if false;
    }
  }
}
```

**Opción A · Consola (rápida):** Firestore Database → pestaña **Reglas** → pega el contenido de `firestore.rules` → **Publicar**.

**Opción B · Firebase CLI:**

```bash
npm install -g firebase-tools
firebase login
firebase use --add        # selecciona tu proyecto
firebase deploy --only firestore:rules
```

El repositorio incluye `firebase.json` y `firestore.indexes.json` listos para la CLI.

### 3. Estructura del documento en Firestore

Colección: **`votos`**

| Campo | Tipo | Valor |
| --- | --- | --- |
| `nombre` | string | Nombre normalizado, 1–40 caracteres |
| `apellido` | string | Apellido normalizado, 1–40 caracteres |
| `eleccion` | string | `"nino"` o `"nina"` |
| `createdAt` | timestamp | `serverTimestamp()` (debe ser igual a `request.time`) |

No se necesita ningún índice compuesto: solo se ordena por `createdAt`.

### 4. Álbum de Google Fotos

- El enlace configurado es **`https://photos.app.goo.gl/uWowMqkZDqLU4inV8`**, tanto en `.env.local` (`NEXT_PUBLIC_GOOGLE_PHOTOS_URL`) como fallback dentro de `config/evento.ts`.
- Para cambiarlo por otro álbum: edita `NEXT_PUBLIC_GOOGLE_PHOTOS_URL` en `.env.local` y, si quieres que también sea el valor por defecto del código, actualiza el fallback en `config/evento.ts`.
- Asegúrate de que el álbum tenga activada la opción **"Permitir que otros agreguen fotos"**.
- Reinicia el servidor o vuelve a desplegar para que el cambio se aplique.

---

## 🎀 Personalizar el evento

Todo lo editable está en **[`config/evento.ts`](config/evento.ts)**:

```ts
export const evento = {
  // 1. Datos principales
  nombresPapas: 'Erick & Krissia',                    // ej. "Nombre de Mamá & Nombre de Papá"
  fechaTexto: 'Domingo 17 de enero de 2027',
  fechaISO: '2027-01-17T15:30:00-06:00',             // hora local El Salvador (UTC-6)
  horaTexto: '3:30 PM',
  nombreLugar: 'Casa de padres',
  direccionLugar: '',                                // opcional
  ciudadLugar: '',                                   // opcional
  googleMapsUrl: 'https://maps.app.goo.gl/jciPzR4wWhyjVJhaA',
  dressCode: 'Ven vestido de azul o rosa según tu equipo',
  zonaHoraria: 'America/El_Salvador',                // solo para Google Calendar
  duracionHoras: 4,

  // 2. Dinámica de regalos
  regalos: {
    titulo: 'Dinámica de Regalos',
    descripcion:
      'Al votar descubrirás qué detallito llevar para el bebé. ¡Tu equipo tiene una misión muy especial!',
  },
  misiones: {
    nino: {
      titulo: '🧸 Misión: Traer pañales (Pampers)',
      mensaje: '🎁 Tu misión Team Niño: Trae un paquete de pañales (Pampers) el día de la fiesta.',
    },
    nina: {
      titulo: '🎀 Misión: Traer toallitas húmedas',
      mensaje: '🎁 Tu misión Team Niña: Trae un paquete de toallitas húmedas el día de la fiesta.',
    },
  },

  // 3. Textos opcionales
  titulo: '¿Niño o Niña?',
  celebracion: 'Gender Reveal',
  frase: '¿Será niño o será niña? Acompáñanos a descubrir este dulce secreto.',
  mensajeSobre: 'Tenemos una sorpresa muy especial...',
} as const;
```

- **Cuenta regresiva:** usa `fechaISO` (formato `AAAA-MM-DDTHH:MM:SS`, opcionalmente con zona horaria como `-06:00`). Al llegar a cero muestra *"¡Llegó el gran día!"*.
- **Google Calendar:** se genera automáticamente con `fechaISO`, `horaTexto`, `duracionHoras`, `zonaHoraria`, título, descripción y lugar.
- **Google Maps:** usa `googleMapsUrl`; pega el enlace exacto de tu ubicación.
- **Nombres:** `nombresPapas` se usa en el hero, el sobre, el pase, el pie, el título de la página y el tablero.
- **Dinámica de regalos:** los textos de `regalos` aparecen en la tarjeta de detalles; `misiones.nino.titulo` y `misiones.nina.titulo` se muestran en las tarjetas de votación, y `misiones.*.mensaje` aparece en el pase según el equipo elegido.

### Cambiar la imagen de WhatsApp y los iconos

```bash
npm run og      # Regenera public/og-image.png leyendo config/evento.ts (requiere Chrome o Edge instalado)
npm run icons   # Regenera public/apple-touch-icon.png
```

`npm run og` usa Chrome/Edge en modo headless. Si no lo encuentra, define la ruta manualmente:

```powershell
$env:CHROME_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"; npm run og
```

### Música

- La app reproduce **`public/musica.mp3`** en bucle. Puedes reemplazarlo por tu canción favorita (mismo nombre y ruta).
- En esta copia se agregó **"A Thousand Years" (Christina Perri)** como canción de la invitación.
- Si alguna vez quieres volver a la nana instrumental original de caja de música (~54 s), ejecuta `npm run musica` (edita `scripts/generate-music.mjs` si quieres cambiar la melodía).

---

## 📜 Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en `http://localhost:3000` |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run typecheck` | Verifica tipos con `tsc --noEmit` |
| `npm run musica` | Regenera `public/musica.mp3` |
| `npm run og` | Regenera `public/og-image.png` desde `config/evento.ts` |
| `npm run icons` | Regenera `public/apple-touch-icon.png` |

---

## 🗂️ Estructura del proyecto

```text
.
├── app/
│   ├── globals.css              # Tailwind + estilos del tablero de proyección
│   ├── layout.tsx               # Fuentes, metadatos Open Graph y viewport
│   ├── page.tsx                 # Ruta / (invitación)
│   └── resultados/
│       └── page.tsx             # Ruta /resultados (metadatos + tablero)
├── components/
│   ├── decoraciones/
│   │   └── Decoraciones.tsx     # Nubes, estrellas, destellos, corazón, patita
│   ├── invitation/
│   │   ├── InvitacionExperience.tsx  # Orquesta sobre, audio, música y página
│   │   ├── WelcomeEnvelope.tsx       # Sobre digital animado en 3D
│   │   ├── MusicToggle.tsx           # Botón flotante 🔊 / 🔇
│   │   ├── HeroSection.tsx           # Portada con ositos y frase
│   │   ├── Countdown.tsx             # Cuenta regresiva en vivo
│   │   ├── EventDetails.tsx          # Fecha, lugar, vestimenta y botones
│   │   ├── VotingSection.tsx         # Formulario, validación, pase y confeti
│   │   ├── VoteCard.tsx              # Tarjeta Team Niño / Team Niña
│   │   ├── VoterPass.tsx             # Pase tipo boleto
│   │   ├── PhotoAlbumCard.tsx        # Tarjeta de Google Fotos
│   │   └── Footer.tsx                # Pie con enlace al tablero
│   ├── ositos/
│   │   └── Osito.tsx                 # Ilustraciones SVG originales (cara y escena)
│   └── resultados/
│       ├── ResultadosDashboard.tsx   # Tablero, controles y tiempo real
│       ├── GraficaVotos.tsx          # Dona Recharts + marcadores por equipo
│       ├── ListaEquipo.tsx           # Columnas de invitados
│       ├── PanelQr.tsx               # QR dinámico
│       └── RevelacionOverlay.tsx      # Anuncio final: ¡Es un Niño! / ¡Es una Niña!
├── config/
│   └── evento.ts                # ⚙️ Configuración central del evento
├── lib/
│   ├── firebase.ts              # Inicialización perezosa de Firebase
│   ├── votos.ts                 # registrarVoto, suscribirVotos (onSnapshot), modo demo
│   ├── useVotos.ts              # Hook con resumen y porcentajes
│   ├── equipos.ts               # Colores, textos y clases de cada equipo
│   ├── votoLocal.ts             # Flag del voto en localStorage
│   ├── fecha.ts                 # Cuenta regresiva y URL de Google Calendar
│   ├── confetti.ts              # Confeti pastel vectorial
│   └── utils.ts                 # Capitalización de nombres y utilidades
├── public/
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-image.png             # 1200×630 optimizada (~130 KB)
│   ├── musica.mp3               # Canción de la invitación (A Thousand Years)
│   └── audios/
│       ├── azul.mp3             # Audio de la revelación azul (¡Es un Niño!)
│       └── rosa.mp3             # Audio de la revelación rosa (¡Es una Niña!)
├── scripts/
│   ├── generate-music.mjs       # Síntesis + MP3
│   ├── generate-og.mjs          # Render de la imagen Open Graph
│   ├── generate-icons.mjs       # Icono Apple
│   └── og-fonts/                # Fuentes usadas solo al generar la imagen OG
├── firestore.rules              # Reglas de seguridad de Firestore
├── firebase.json
├── firestore.indexes.json
├── .env.example
├── .env.local.example
└── README.md
```

---

## 🧠 Cómo funciona por dentro

### Flujo de la invitación

1. `InvitacionExperience` muestra `WelcomeEnvelope` a pantalla completa y bloquea el scroll del cuerpo.
2. Al pulsar **Abrir Invitación** se ejecuta `lanzarConfettiApertura()` y `audio.play()` dentro del mismo gesto del usuario (así los navegadores permiten la reproducción automática).
3. El volumen sube gradualmente de `0` a `0.48`; el `<audio>` tiene `loop` y `preload="auto"`.
4. El sobre se abre, la carta sube, la capa se desvanece y el hero entra con una coreografía escalonada.
5. El botón flotante de música pausa o reanuda el audio en cualquier momento.

### Votación y pase

- `VotingSection` lee `localStorage['gender-reveal-ositos:voto']` al montar. Si existe, muestra directamente el pase.
- Al confirmar: valida equipo + nombre + apellido, normaliza con `capitalizarNombre`, llama a `registrarVoto()` y guarda el flag con `guardarVotoLocal()`.
- `registrarVoto()` primero consulta los votos existentes y compara `nombre` + `apellido` con `trim().toLowerCase()`. Si encuentra una coincidencia devuelve `{ voto: existente, duplicado: true }` sin ejecutar `addDoc`; si no, crea el documento con `addDoc(collection(db, 'votos'), { nombre, apellido, eleccion, createdAt: serverTimestamp() })` y devuelve `{ voto, duplicado: false }`.
- El pase guarda el campo `duplicado` en `localStorage`; cuando es `true`, el título del pase muestra *"¡Ya teníamos registrado tu voto!"* y conserva la elección original del invitado.
- **Registrar otro acompañante** limpia el formulario y permite emitir otro voto desde el mismo dispositivo; el pase y el flag se actualizan al nuevo invitado.
- El pase muestra nombre completo, equipo, fecha, lugar y un código corto derivado del ID del documento.

### Tiempo real

- `suscribirVotos()` crea la consulta `query(collection(db, 'votos'), orderBy('createdAt', 'asc'))` y escucha con `onSnapshot`.
- `useVotos()` calcula conteos y porcentajes; el porcentaje de Niña es el complemento del de Niño para que siempre sumen 100 %.
- Las listas usan `AnimatePresence`; cuando entra un voto nuevo, la lista se desplaza suavemente hasta el final.

### QR dinámico

- En producción usa `window.location.origin + '/'`, así funciona en cualquier dominio.
- En `localhost` usa `NEXT_PUBLIC_SITE_URL` solo si configuraste un dominio público real; de lo contrario muestra `http://localhost:3000/`.
- Para probar el QR desde un celular en tu red local, define `NEXT_PUBLIC_SITE_URL=http://TU-IP-LAN:3000` (y arranca con `npm run dev -- -H 0.0.0.0`).

---

## ☁️ Despliegue en Vercel

1. Sube el repositorio a GitHub/GitLab/Bitbucket e impórtalo en [Vercel](https://vercel.com/new).
2. En **Settings → Environment Variables**, agrega todas las variables de `.env.example` con tus valores reales (para Production, Preview y Development).
3. Configura `NEXT_PUBLIC_SITE_URL` con tu dominio final, por ejemplo `https://nuestro-revelado.vercel.app`.
   - Si no la defines, el layout usa automáticamente `VERCEL_PROJECT_PRODUCTION_URL` o `VERCEL_URL` para `metadataBase`.
4. Despliega. Vercel ejecuta `npm run build` automáticamente.
5. Publica las reglas de Firestore (`firebase deploy --only firestore:rules` o desde la consola).

### Consejos para compartir por WhatsApp

- Comparte la URL raíz (`https://tu-dominio/`), no `/resultados`.
- Espera a que el despliegue de producción esté listo y abre el enlace una vez en el navegador antes de reenviarlo.
- `public/og-image.png` pesa ~130 KB, dentro de lo recomendado para vistas previas.
- Si cambias nombres o fecha, ejecuta `npm run og` y vuelve a desplegar para actualizar la imagen.
- WhatsApp suele cachear la vista previa; si ya compartiste el enlace antes, prueba con un parámetro como `?v=2` o espera unos minutos.

### Durante la fiesta

1. Conecta la laptop/PC al televisor o proyector en modo **extendido** o **duplicado** (16:9).
2. Abre `https://tu-dominio/resultados`.
3. Pulsa **Pantalla completa** (icono de expandir) y, cuando quieras revelar solo la gráfica, **Modo presentación**.
4. Deja la pantalla así: los votos nuevos aparecen solos, sin recargar.
5. Usa **Ocultar nombres** si prefieres mostrar únicamente la gráfica y el QR durante la cena o antes del conteo final.

---

## 🧯 Solución de problemas

| Problema | Causa probable | Solución |
| --- | --- | --- |
| Aparece **Modo demo** | Faltan credenciales de Firebase o siguen siendo las de ejemplo | Completa `.env.local` con los valores reales y reinicia `npm run dev` |
| *"Firestore rechazó la operación"* | Reglas no publicadas o campos distintos | Publica `firestore.rules` y verifica la colección `votos` |
| La música no suena | El navegador bloqueó el autoplay o falta `public/musica.mp3` | Recarga y pulsa de nuevo **Abrir Invitación**; verifica que `public/musica.mp3` exista y que el botón no esté en silencio |
| El QR apunta a `localhost` | Estás probando en local sin dominio público configurado | Define `NEXT_PUBLIC_SITE_URL` con tu dominio de Vercel (o tu IP LAN para pruebas) |
| WhatsApp no muestra la imagen | URL incorrecta, caché o imagen no accesible | Usa la URL raíz, verifica `NEXT_PUBLIC_SITE_URL`, comprueba que `https://tu-dominio/og-image.png` abra, y espera o cambia la URL con `?v=2` |
| El botón **Pantalla completa** no hace nada | El navegador o iOS lo bloquea | Usa el modo pantalla completa del navegador (F11) o el modo presentación |
| No aparece el pase al recargar | `localStorage` bloqueado o borrado | Vuelve a votar; el voto ya quedó guardado en Firestore aunque el pase local no se recuerde |

---

## 🔒 Privacidad y buenas prácticas

- Los nombres de los invitados son visibles públicamente en `/resultados` y en la colección `votos`. Comparte el enlace del tablero solo con personas de confianza y considera no indexarlo (la ruta ya incluye `robots: noindex`).
- Los votos no se pueden editar ni eliminar desde el cliente; si necesitas moderar alguno, hazlo desde la consola de Firebase.
- No hay autenticación: cualquiera con el enlace puede votar. El flag en `localStorage` es una comodidad, no un mecanismo de seguridad.
- Si quieres mayor privacidad, puedes cambiar `allow read: if true` por una regla con autenticación anónima o por una fecha de cierre.

---

Hecho con mucho amor para una dulce sorpresa. 🎈
