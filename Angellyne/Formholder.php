<?php
// Collect form data safely
$name          = isset($_POST['name']) ? trim($_POST['name']) : '';
$visitor_email = isset($_POST['email']) ? trim($_POST['email']) : '';
$message       = isset($_POST['message']) ? trim($_POST['message']) : '';

 

// Email settings
$email_from    = 'theangellyneguesthouse@gmail.com'; // must be an email on your domain
$email_subject = 'New Form Submission';

// Build email body (no strange dots/spaces)
$email_body  = "New message from your website:\n\n";
$email_body .= "User Name: $name\n";
$email_body .= "User Email: $visitor_email\n";
$email_body .= "User Message:\n$message\n";

// Recipient
$to = 'theangellyneguesthouse@gmail.com';

// Headers
$headers  = "From: $email_from\r\n";
$headers .= "Reply-To: $visitor_email\r\n";

// Send email
mail($to, $email_subject, $email_body, $headers);

// Redirect after sending
header("Location: Contact.html");
exit;
?>