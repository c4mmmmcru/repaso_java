document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que el formulario se envíe de forma predeterminada

    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;
    const mensajeError = document.getElementById('mensaje-error');

    // Valores predefinidos (¡NO USAR EN PRODUCCIÓN!)
    const usuarioCorrecto = 'Camila';
    const contrasenaCorrecta = '123456';

    if (usuario === usuarioCorrecto && contrasena === contrasenaCorrecta) {
        // Redirigir a la página de bienvenida
        window.location.href = 'bienvenida.html';
    } else {
        // Mostrar mensaje de error
        mensajeError.textContent = 'Usuario o contraseña incorrectos.';
    }
});