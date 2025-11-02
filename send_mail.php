<?php
// ============================
// BACKEND - FORMULARIO DE CONTACTO
// ============================

// Configuración
$destinatario = "gonzalezlautaro03@gmail.com"; // 📩 CAMBIÁ ESTE MAIL
$asunto = "Nuevo mensaje desde Energy Sapiens — Sitio Web";

// Sanitizamos entradas
$nombre  = htmlspecialchars(trim($_POST['nombre'] ?? ''));
$email   = filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL);
$mensaje = htmlspecialchars(trim($_POST['mensaje'] ?? ''));

if (!$nombre || !$email || !$mensaje) {
    die("Error: Faltan datos obligatorios.");
}

// Armamos el contenido del correo
$cuerpo = "
<h2>Nuevo mensaje de contacto</h2>
<p><strong>Nombre:</strong> {$nombre}</p>
<p><strong>Email:</strong> {$email}</p>
<p><strong>Mensaje:</strong></p>
<p>{$mensaje}</p>
<hr>
<p style='font-size: 12px; color: #555;'>Enviado automáticamente desde el formulario de contacto de <strong>Energy Sapiens</strong>.</p>
";

// Cabeceras
$cabeceras = "MIME-Version: 1.0\r\n";
$cabeceras .= "Content-type:text/html;charset=UTF-8\r\n";
$cabeceras .= "From: {$nombre} <{$email}>\r\n";

// Envío
if (mail($destinatario, $asunto, $cuerpo, $cabeceras)) {
    echo "<script>
      alert('✅ Tu mensaje fue enviado correctamente. ¡Gracias por contactarnos!');
      window.location.href='contact.html';
    </script>";
} else {
    echo "<script>
      alert('❌ Ocurrió un error al enviar el mensaje. Por favor, intentá nuevamente.');
      window.location.href='contact.html';
    </script>";
}
?>
