<?php include 'layouts/head.php'; ?>

<body>

<?php include 'layouts/sidebar.php'; ?>

<main>

<?php include 'layouts/navbar.php'; ?>
<?php
$routes = require 'routes.php';
$page = $_GET['page'] ?? 'home';
if (isset($routes[$page])) {
    $route = $routes[$page];
    include $route['view'];
} else {
    include 'partials/404.php';
}
?>


</main>

<?php include 'layouts/script.php'; ?>

</body>