# Configuración de Firebase

Para usar Firebase y sincronizar datos entre dispositivos, sigue estos pasos:

## Pasos para configurar Firebase

### 1. Crear un proyecto en Firebase

1. Ve a [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Haz clic en "Agregar proyecto"
3. Ingresa un nombre para el proyecto (ej: "sistema-recompensas")
4. Deshabilita Google Analytics (no es necesario para este proyecto)
5. Haz clic en "Crear proyecto"

### 2. Crear una base de datos Firestore

1. En el menú izquierdo, selecciona "Firestore Database"
2. Haz clic en "Crear base de datos"
3. Elige una ubicación (ej: nam5 (us-central))
4. Selecciona "Modo de producción" o "Modo de prueba"
5. Haz clic en "Crear"

### 3. Obtener la configuración del proyecto

1. En el menú izquierdo, haz clic en el icono de engranaje (⚙️) y selecciona "Configuración del proyecto"
2. Ve a la sección "Tus apps" y haz clic en el icono web (</>)
3. Ingresa un nombre para la app (ej: "Sistema Recompensas")
4. Desmarca "Firebase Hosting" (no es necesario)
5. Haz clic en "Registrar app"
6. Copia la configuración que aparece (debe verse así):

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

### 4. Configurar las reglas de seguridad de Firestore

Para que tu aplicación funcione, necesitas configurar las reglas de seguridad:

1. Ve a "Firestore Database" > "Reglas"
2. Reemplaza las reglas actuales con:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /children/{document=**} {
      allow read, write: if true;
    }
  }
}
```

3. Haz clic en "Publicar"

**⚠️ Advertencia:** Estas reglas permiten que cualquier persona con acceso a tu app pueda leer y escribir datos. Para producción, deberías implementar autenticación.

### 5. Configurar la aplicación

1. Abre la aplicación en tu navegador
2. Haz clic en el botón "⚙️ Configurar" en la barra de estado
3. Ingresa los datos de tu configuración de Firebase:
   - API Key
   - Auth Domain (ej: tu-proyecto.firebaseapp.com)
   - Project ID
   - Storage Bucket (opcional)
   - Messaging Sender ID (opcional)
   - App ID
4. Haz clic en "Guardar"
5. La aplicación se recargará automáticamente

## Ventajas de usar Firebase

✅ **Sincronización en tiempo real:** Los cambios se reflejan en todos los dispositivos
✅ **Persistencia en la nube:** Los datos no se pierden al limpiar el navegador
✅ **Acceso múltiple:** Puedes acceder desde diferentes dispositivos
✅ **Gratis:** El plan gratuito incluye suficiente espacio para este uso

## Volver a LocalStorage

Si prefieres no usar Firebase y volver al almacenamiento local:

1. Haz clic en "⚙️ Configurar"
2. Haz clic en "Borrar configuración"
3. La aplicación volverá a usar LocalStorage

## Solución de problemas

### Error: "Error al inicializar Firebase"

- Verifica que todos los campos estén completos
- Asegúrate de que el Project ID sea correcto
- Verifica que Firestore esté habilitado en tu proyecto

### Error: "Missing or insufficient permissions"

- Revisa las reglas de seguridad de Firestore
- Asegúrate de haber publicado las reglas

### Los datos no se sincronizan

- Verifica tu conexión a internet
- Revisa la consola del navegador (F12) para ver errores
- Asegúrate de que la configuración de Firebase sea correcta