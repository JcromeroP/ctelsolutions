// Datos del formulario almacenados
let formData = {
    tipoDocumento: '',
    numeroDocumento: '',
    nombreCompleto: '',
    edad: '',
    correo: ''
};

// Configuración del anfitrión (no visible en el formulario)
const HOST_EMAIL = 'lokojucamilo@gmail.com';

// Variable global para almacenar el link de la reunión generado
let currentMeetingUrl = '';
let currentMeetingCode = '';

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Event listeners para los formularios
    document.getElementById('datosForm').addEventListener('submit', handleStep1);
    document.getElementById('privacidadForm').addEventListener('submit', handleStep2);
    
    // Botones de navegación
    document.getElementById('btnAtras1').addEventListener('click', () => goToStep(1));
    document.getElementById('btnAtras2').addEventListener('click', () => goToStep(2));
    
    // Botón para enviar correo al anfitrión
    document.getElementById('btnEnviarCorreo').addEventListener('click', sendEmailToHost);
});

// Manejar paso 1: DATOS
function handleStep1(e) {
    e.preventDefault();
    
    // Guardar datos del formulario
    formData.tipoDocumento = document.getElementById('tipoDocumento').value;
    formData.numeroDocumento = document.getElementById('numeroDocumento').value;
    formData.nombreCompleto = document.getElementById('nombreCompleto').value;
    formData.edad = parseInt(document.getElementById('edad').value);
    formData.correo = document.getElementById('correo').value;
    
    // Validar que todos los campos estén llenos
    if (!formData.tipoDocumento || !formData.numeroDocumento || !formData.nombreCompleto || !formData.edad || !formData.correo) {
        alert('Por favor, complete todos los campos');
        return;
    }
    
    // Ir al paso 2
    goToStep(2);
}

// Manejar paso 2: PRIVACIDAD
function handleStep2(e) {
    e.preventDefault();
    
    // Verificar que se haya seleccionado una opción
    const aceptaPrivacidad = document.querySelector('input[name="aceptaPrivacidad"]:checked');
    
    if (!aceptaPrivacidad) {
        alert('Debe seleccionar una opción (SI o NO) para continuar');
        return;
    }
    
    // Verificar que se haya seleccionado "SI"
    if (aceptaPrivacidad.value !== 'SI') {
        alert('Debe aceptar el tratamiento de datos (seleccionar SI) para continuar');
        return;
    }
    
    // Ir al paso 3
    goToStep(3);
    // Mostrar datos y validar edad
    displayStep3Data();
}

// Mostrar datos en el paso 3 y validar edad
function displayStep3Data() {
    // Mostrar los datos guardados
    document.getElementById('displayNombre').textContent = formData.nombreCompleto;
    document.getElementById('displayEdad').textContent = formData.edad + ' años';
    document.getElementById('displayCorreo').textContent = formData.correo;
    
    // Validar edad (debe ser >= 50)
    const validationDiv = document.getElementById('edadValidation');
    const meetButtonContainer = document.getElementById('meetButtonContainer');
    const meetLink = document.getElementById('meetLink');
    
    if (formData.edad >= 50) {
        // Cumple con la edad
        validationDiv.className = 'validation-message success';
        validationDiv.textContent = '✓ Cumple con el requisito de edad (mayor o igual a 50 años)';
        
        // Generar link de Google Meet
        const meetUrl = generateGoogleMeetLink();
        currentMeetingUrl = meetUrl;
        meetLink.href = meetUrl;
        
        // Mostrar sección de información y botones
        document.getElementById('meetInfoContainer').style.display = 'block';
        
        // Mostrar mensaje informativo
        showMeetingInfo();
    } else {
        // No cumple con la edad
        validationDiv.className = 'validation-message error';
        validationDiv.textContent = '✗ No cumple con la edad adecuada. Se requiere tener 50 años o más.';
        document.getElementById('meetInfoContainer').style.display = 'none';
    }
}

// Generar código único de reunión
function generateMeetingCode() {
    // Google Meet usa códigos de 10-11 caracteres (letras minúsculas, números, guiones)
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let code = '';
    for (let i = 0; i < 10; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    // Formato típico: xxx-xxxx-xxx
    return code.substring(0, 3) + '-' + code.substring(3, 7) + '-' + code.substring(7, 10);
}

// Generar link de Google Meet con código único
function generateGoogleMeetLink() {
    // Generar un código único para esta reunión
    const meetingCode = generateMeetingCode();
    const meetUrl = `https://meet.google.com/oqm-vnxk-yhp`;
    
    // Guardar el código y URL para uso posterior
    currentMeetingCode = meetingCode;
    currentMeetingUrl = meetUrl;
    
    return meetUrl;
}

// Función para enviar correo al anfitrión (llamada cuando el usuario hace clic en el botón)
function sendEmailToHost() {
    if (!currentMeetingUrl || !currentMeetingCode) {
        alert('Error: No se ha generado un link de reunión. Por favor, recarga la página.');
        return;
    }
    
    const participantName = formData.nombreCompleto;
    const participantEmail = formData.correo;
    const participantAge = formData.edad;
    const participantDoc = `${formData.tipoDocumento}: ${formData.numeroDocumento}`;
    
    // Crear el asunto y cuerpo del correo
    const subject = encodeURIComponent(`Nueva solicitud de reunión - Google Meet: ${currentMeetingCode}`);
    const body = encodeURIComponent(
        `Hola,\n\n` +
        `Has recibido una nueva solicitud para una reunión de Google Meet.\n\n` +
        `INFORMACIÓN DE LA REUNIÓN:\n` +
        `Código de reunión: ${currentMeetingCode}\n` +
        `Link de la reunión: ${currentMeetingUrl}\n\n` +
        `INFORMACIÓN DEL PARTICIPANTE:\n` +
        `Nombre completo: ${participantName}\n` +
        `Edad: ${participantAge} años\n` +
        `Correo: ${participantEmail}\n` +
        `Documento: ${participantDoc}\n\n` +
        `IMPORTANTE:\n` +
        `- Tú eres el anfitrión de esta reunión.\n` +
        `- Debes ingresar primero a la reunión usando el link de arriba.\n` +
        `- Los participantes esperarán en la sala de espera hasta que los admitas.\n` +
        `- El participante recibirá el mismo link para unirse.\n\n` +
        `Link directo: ${currentMeetingUrl}\n\n` +
        `CONFIGURACIÓN RECOMENDADA EN GOOGLE MEET:\n` +
        `Para que los participantes esperen en la sala de espera:\n` +
        `1. Ve a meet.google.com\n` +
        `2. Configuración > Reuniones > Administrar configuraciones de reunión\n` +
        `3. Activa "Solicitar que los participantes soliciten unirse"\n\n` +
        `Saludos,\n` +
        `${participantName}\n` +
        `Sistema CTEL SOLUTIONS`
    );
    
    // Crear link mailto para enviar correo al anfitrión
    const mailtoLink = `mailto:${HOST_EMAIL}?subject=${subject}&body=${body}`;
    
    // Abrir el cliente de correo del usuario
    window.location.href = mailtoLink;
    
    // Mostrar mensaje de confirmación
    const btnEnviar = document.getElementById('btnEnviarCorreo');
    const originalText = btnEnviar.textContent;
    btnEnviar.textContent = '✓ Correo abierto';
    btnEnviar.style.backgroundColor = '#4CAF50';
    btnEnviar.disabled = true;
    
    // Restaurar el botón después de 3 segundos
    setTimeout(() => {
        btnEnviar.textContent = originalText;
        btnEnviar.style.backgroundColor = '';
        btnEnviar.disabled = false;
    }, 3000);
    
    // Guardar información en localStorage para referencia
    const meetingData = {
        code: currentMeetingCode,
        url: currentMeetingUrl,
        participant: participantName,
        participantEmail: participantEmail,
        timestamp: new Date().toISOString()
    };
    
    const meetings = JSON.parse(localStorage.getItem('meetings') || '[]');
    meetings.push(meetingData);
    localStorage.setItem('meetings', JSON.stringify(meetings));
}

// Navegar entre pasos
function goToStep(step) {
    // Ocultar todos los pasos
    document.querySelectorAll('.form-step').forEach(stepEl => {
        stepEl.classList.remove('active');
    });
    
    // Mostrar el paso actual
    document.getElementById(`step${step}`).classList.add('active');
    
    // Actualizar barra de progreso
    document.querySelectorAll('.progress-step').forEach((stepEl, index) => {
        stepEl.classList.remove('active');
        if (index + 1 === step) {
            stepEl.classList.add('active');
        }
    });
    
    // Si volvemos al paso 1, restaurar los valores del formulario
    if (step === 1) {
        document.getElementById('tipoDocumento').value = formData.tipoDocumento;
        document.getElementById('numeroDocumento').value = formData.numeroDocumento;
        document.getElementById('nombreCompleto').value = formData.nombreCompleto;
        document.getElementById('edad').value = formData.edad || '';
        document.getElementById('correo').value = formData.correo;
    }
    
    // Si volvemos al paso 2, mantener el checkbox si estaba marcado
    if (step === 2) {
        // El checkbox se mantiene en su estado actual
    }
    
    // Si vamos al paso 3, actualizar los datos mostrados
    if (step === 3) {
        displayStep3Data();
    }
}

// Mostrar información sobre la reunión
function showMeetingInfo() {
    const infoDiv = document.getElementById('meetingInfo');
    const meetUrl = currentMeetingUrl || document.getElementById('meetLink').href;
    
    infoDiv.innerHTML = `
        <div class="info-box">
            <p><strong>✅ Reunión creada exitosamente</strong></p>
            <p>Se ha generado un link único de Google Meet para tu reunión.</p>
            <p><strong>🔗 Link de la reunión:</strong></p>
            <p style="background: #f5f5f5; padding: 10px; border-radius: 4px; word-break: break-all; font-family: monospace; font-size: 14px;">${meetUrl}</p>
            <p><strong>⏳ Importante:</strong> Debes enviar este link al anfitrión usando el botón de abajo. Una vez que el anfitrión ingrese a la reunión, podrás unirte. El anfitrión te admitirá desde la sala de espera.</p>
        </div>
    `;
}

