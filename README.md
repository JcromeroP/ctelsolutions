# Formulario CTEL SOLUTIONS - Google Meet con Anfitrión

## Configuración del Sistema

### Correo del Anfitrión
El correo del anfitrión está configurado en `script.js`:
```javascript
const HOST_EMAIL = 'lokojucamilo@gmail.com';
```

Este correo **NO se muestra** en el formulario, solo se usa internamente para las notificaciones.

## Cómo Funciona

1. **El participante completa el formulario** y si cumple con los requisitos (edad >= 50 años), se genera un link único de Google Meet.

2. **El participante envía el correo al anfitrión** haciendo clic en el botón "📧 Enviar reunión al anfitrión". Esto abre su cliente de correo con un mensaje prellenado dirigido a `lokojucamilo@gmail.com` que incluye:
   - El link de la reunión
   - Información del participante
   - Instrucciones para configurar la sala de espera

3. **El anfitrión recibe el correo** y puede hacer clic en el link para acceder a la reunión.

4. **El participante también puede acceder** usando el botón "Acceder a Google Meet", pero debe esperar a que el anfitrión ingrese primero y lo admita desde la sala de espera.

## Configuración de Google Meet para Sala de Espera

Para que los participantes esperen hasta que el anfitrión los admita, debes configurar Google Meet:

### Opción 1: Configuración Global (Recomendada)

1. Ve a [meet.google.com](https://meet.google.com)
2. Inicia sesión con tu cuenta de Google (lokojucamilo@gmail.com)
3. Haz clic en el ícono de **Configuración** (⚙️)
4. Ve a **Reuniones** > **Administrar configuraciones de reunión**
5. Activa la opción: **"Solicitar que los participantes soliciten unirse"**
6. Guarda los cambios

### Opción 2: Por Reunión Individual

Cuando crees una nueva reunión:
1. Crea la reunión en Google Meet
2. Antes de compartir el link, ve a **Configuración de la reunión**
3. Activa **"Solicitar que los participantes soliciten unirse"**
4. Comparte el link

## Flujo de Trabajo Recomendado

1. **Participante completa el formulario** → Se genera link único de Google Meet
2. **Participante hace clic en "Enviar reunión al anfitrión"** → Se abre su cliente de correo con el mensaje prellenado
3. **Participante envía el correo** al anfitrión (lokojucamilo@gmail.com)
4. **Anfitrión recibe el correo** → Hace clic en el link para acceder a la reunión
5. **Anfitrión configura sala de espera** → Activa la opción de solicitar admisión (si no está activada globalmente)
6. **Participante intenta unirse** usando el botón "Acceder a Google Meet" → Queda en sala de espera
7. **Anfitrión admite al participante** → Pueden comenzar la reunión

## Notas Importantes

- Los links generados son únicos para cada solicitud
- El anfitrión debe ingresar primero a la reunión
- Los participantes verán una sala de espera hasta ser admitidos
- La información de las reuniones se guarda en localStorage del navegador
- Las notificaciones se envían mediante mailto (requiere cliente de correo configurado)

## Mejoras Futuras

Para una implementación más robusta, se recomienda:
- Integrar con Google Calendar API para crear reuniones programadas automáticamente
- Usar un servicio de correo (EmailJS, SendGrid, etc.) para enviar notificaciones automáticas
- Implementar un backend que gestione las reuniones y notificaciones
- Agregar autenticación para garantizar que el anfitrión sea siempre el mismo

## Solución de Problemas

### El correo no se abre automáticamente
- El sistema usa `mailto:` que abre tu cliente de correo predeterminado
- Debes tener configurado un cliente de correo (Outlook, Gmail, Thunderbird, etc.)
- Si no se abre automáticamente, verifica la configuración de tu navegador
- El link de la reunión también se muestra en pantalla para que puedas copiarlo manualmente

### Los participantes no esperan en la sala de espera
- Verifica que la configuración de Google Meet esté activada
- Asegúrate de que el anfitrión ingrese primero
- Revisa la configuración de la reunión específica

### El link no funciona
- Los links generados son códigos aleatorios
- El anfitrión debe crear la reunión primero usando el link
- Una vez creada, el link funcionará para todos los participantes

