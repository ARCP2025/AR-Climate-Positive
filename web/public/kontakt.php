<?php
/**
 * Contact form handler for ar-climatepositive.de.
 *
 * Runs on the site's own webspace at ALL-INKL.COM (servers in Germany) and sends
 * the enquiry by email with the server's own mail function. No third-party
 * service is involved, which matches the privacy policy (section 4
 * "Kontaktformular"). Used only in the ALL-INKL build (PUBLIC_HOST=allinkl);
 * the Netlify build uses Netlify Forms instead.
 *
 * SPF: the domain's SPF record must include "include:spf.kasserver.com",
 * otherwise Microsoft 365 may treat these mails as spoofed.
 * Nothing is written to disk or a database.
 *
 * Called by the form on /contact and /en/contact (fetch, expects JSON back).
 */

declare(strict_types=1);

// ---- Settings -------------------------------------------------------------
const RECIPIENT = 'info@ar-climatepositive.de';
// Sender address: must belong to the site's own domain, otherwise the
// recipient's spam filter may reject the mail.
const SENDER = 'website@ar-climatepositive.de';
const SENDER_NAME = 'Website AR Climate Positive';
const SUBJECT = 'Neue Anfrage über ar-climatepositive.de';

// Maximum characters kept per field.
const MAX_LENGTHS = [
    'name' => 200,
    'email' => 254,
    'organisation' => 200,
    'ort' => 100,
    'thema' => 100,
    'message' => 10000,
];
// ---------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, bool $success): void
{
    http_response_code($status);
    echo json_encode(['success' => $success]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}

// Honeypot: real visitors never see or fill this field. Pretend success so
// bots get no signal, but send nothing.
if (trim((string)($_POST['botcheck'] ?? '')) !== '') {
    respond(200, true);
}

/** Read a field as a trimmed, valid UTF-8 single string within its length limit. */
function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    $value = trim($value);
    // Keep at most N characters; the /u flag also rejects invalid UTF-8.
    // (Plain preg instead of mbstring, so no PHP extension is required.)
    if (!preg_match('/^.{0,' . MAX_LENGTHS[$key] . '}/su', $value, $m)) {
        return '';
    }
    return $m[0];
}

/** Single-line fields: strip line breaks and control characters (blocks header injection). */
function line(string $key): string
{
    return trim((string)preg_replace('/[\x00-\x1F\x7F]+/u', ' ', field($key)));
}

$name = line('name');
$email = line('email');
$organisation = line('organisation');
$ort = line('ort');
$thema = line('thema');
// Message keeps its line breaks but loses other control characters.
$message = (string)preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', field('message'));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, false);
}

$body = implode("\n", [
    'Neue Anfrage über das Kontaktformular der Website:',
    '',
    'Thema:        ' . ($thema !== '' ? $thema : '–'),
    'Name:         ' . $name,
    'E-Mail:       ' . $email,
    'Organisation: ' . ($organisation !== '' ? $organisation : '–'),
    'Ort / PLZ:    ' . ($ort !== '' ? $ort : '–'),
    '',
    'Nachricht:',
    $message,
    '',
    '--',
    'Antworten Sie direkt auf diese E-Mail, um der anfragenden Person zu schreiben.',
]);

$encode = static fn(string $s): string => '=?UTF-8?B?' . base64_encode($s) . '?=';

$headers = implode("\r\n", [
    'From: ' . $encode(SENDER_NAME) . ' <' . SENDER . '>',
    'Reply-To: ' . $encode($name) . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

// "-f" sets the envelope sender so bounces go to our own domain.
$sent = mail(RECIPIENT, $encode(SUBJECT), $body, $headers, '-f' . SENDER);

respond($sent ? 200 : 500, $sent);
