<?php
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$host = '192.168.56.11';
$user = 'app';
$pass = 'app1234';
$db   = 'tienda';

$ok = false; $error = ''; $productos = [];

try {
    $conn = mysqli_init();
    $conn->options(MYSQLI_OPT_CONNECT_TIMEOUT, 3);
    $conn->real_connect($host, $user, $pass, $db);
    $ok = true;
    $res = $conn->query('SELECT nombre, precio FROM productos ORDER BY id');
    $productos = $res->fetch_all(MYSQLI_ASSOC);
    $conn->close();
} catch (Throwable $e) {
    $error = $e->getMessage();
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>TiendaDAW</title>
  <style>
    body { font-family: sans-serif; max-width: 600px; margin: 2rem auto; }
    .estado { padding: 1rem; border-radius: 6px; color: #fff; font-weight: bold; }
    .ok  { background: #2e7d32; }
    .err { background: #c62828; }
    table { border-collapse: collapse; margin-top: 1rem; }
    td, th { border: 1px solid #ccc; padding: .4rem .8rem; }
  </style>
</head>
<body>
  <h1>TiendaDAW</h1>
  <p>Servidor web: <b><?= htmlspecialchars(gethostname()) ?></b></p>

  <?php if ($ok): ?>
    <div class="estado ok">✔ Conexión con la base de datos CORRECTA (<?= htmlspecialchars($host) ?>)</div>
    <table>
      <tr><th>Producto</th><th>Precio</th></tr>
      <?php foreach ($productos as $p): ?>
        <tr><td><?= htmlspecialchars($p['nombre']) ?></td><td><?= number_format($p['precio'], 2) ?> €</td></tr>
      <?php endforeach; ?>
    </table>
  <?php else: ?>
    <div class="estado err">✘ ERROR: no se pudo conectar con la base de datos</div>
    <p>Detalle: <?= htmlspecialchars($error) ?></p>
  <?php endif; ?>
</body>
</html>
