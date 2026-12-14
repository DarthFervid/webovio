<?php

$name = $_POST["name"] ?? "";
$email = $_POST["email"] ?? "";
$message = $_POST["message"] ?? "";
$additionalFields = $_POST["additional_fields"] ?? [];

echo "<h1>Hello, " . htmlspecialchars($name) . "!</h1>";
echo "<p>Your email: " . htmlspecialchars($email) . "</p>";
echo "<p>Your message: " . htmlspecialchars($message) . "</p>"

foreach ($additionalFields as $value) {
    echo "<p>" . htmlspecialchars($value) . "</p>";
}

?>