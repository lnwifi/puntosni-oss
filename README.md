# Sistema de Recompensas - PWA

Sistema de puntos para niños que permite ganar recompensas por buenas acciones y perder puntos por mal comportamiento.

## Características

- ✅ Sistema de puntos (+10 por acción)
- ⚠️ Penalizaciones (-10 por acción)
- 🎁 Canje de recompensas personalizables
- 👨‍👩‍👧‍👦 Soporte para múltiples hijos con avatares (niño/niña)
- 📋 Historial completo de actividades
- 💾 Datos guardados localmente (LocalStorage)
- ☁️ Sincronización opcional con Firebase
- 📱 PWA instalable en dispositivos móviles
- 🔄 Funciona offline
- 📱 **100% Responsive - Adaptado a todos los dispositivos**

## Diseño Responsive

La aplicación está completamente optimizada para funcionar en todos los tamaños de pantalla:

### 📱 Móviles (360px - 576px)
- Grid de una columna
- Botones grandes y fáciles de tocar
- Modal adaptado
- Navegación optimizada

### 📱 Tablets (576px - 992px)
- Grid de dos columnas
- Tarjetas más compactas
- Espaciado optimizado

### 💻 Desktop (992px - 1200px)
- Grid de múltiples columnas
- Diseño completo
- Mayor densidad de información

### 🖥️ Desktop Grande (1200px+)
- Máximo aprovechamiento del espacio
- Grid de 3-4 columnas
- Diseño expansivo

### ✨ Características Responsive
- **Touch-friendly:** Botones mínimos de 44px de alto
- **Adaptable:** Grids flexibles con CSS Grid
- **Optimizado:** Media queries para todos los breakpoints
- **Accesible:** Soporte para preferencias de movimiento reducido
- **Print-friendly:** Optimizado para imprimir
- **Safe Areas:** Soporte para notch y barras de navegación

## Instalación Local

1. Clona o descarga este repositorio
2. Abre `index.html` en tu navegador

## Configuración de Firebase (Opcional)

Para sincronizar datos entre dispositivos, puedes configurar Firebase:

1. Abre la aplicación
2. Haz clic en "⚙️ Configurar" en la barra inferior
3. Sigue las instrucciones en [FIREBASE_SETUP.md](FIREBASE_SETUP.md)

**Modos de almacenamiento:**
- 💾 **LocalStorage:** Los datos se guardan solo en el dispositivo actual (predeterminado)
- ☁️ **Firebase:** Los datos se sincronizan entre todos los dispositivos

## Despliegue en Vercel

### Opción 1: Desde tu computadora

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Entra al directorio del proyecto:
```bash
cd puntos
```

3. Despliega:
```bash
vercel
```

### Opción 2: Desde GitHub

1. Sube el código a un repositorio de GitHub
2. Ve a [vercel.com](https://vercel.com) y crea una cuenta
3. Importa tu repositorio de GitHub
4. Despliega automáticamente

## Instalación como PWA

1. Abre la aplicación en un navegador moderno (Chrome, Edge, Safari)
2. Acepta el aviso de instalación cuando aparezca
3. La app se instalará en tu dispositivo

## Uso

1. Agrega tus hijos usando el botón "+ Agregar Hijo"
2. Selecciona un hijo del menú desplegable
3. Haz clic en las acciones para sumar o restar puntos
4. Canjea recompensas cuando tengas suficientes puntos
5. Revisa el historial de actividades

## Personalización

Puedes modificar:
- Acciones y penalizaciones en `index.html`
- Recompensas y sus costos en `index.html`
- Colores y estilos en `styles.css`
- Puntos por acción en `script.js`

## Archivos

- `index.html` - Estructura principal
- `styles.css` - Estilos responsive
- `script.js` - Lógica de la aplicación
- `manifest.json` - Configuración PWA
- `sw.js` - Service Worker para offline
- `vercel.json` - Configuración Vercel

## Soporte

Para problemas o sugerencias, crea un issue en el repositorio.