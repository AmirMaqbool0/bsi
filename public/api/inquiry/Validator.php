<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * Server-side validation and normalisation. The browser's checks are a convenience only —
 * every field is re-validated here against options.json. Unknown keys are ignored, and
 * privileged values (status, score, timestamps, reference) are never read from the request.
 */
final class Validator
{
    /** @var array<string, string> */
    private array $errors = [];

    /**
     * @param array<string, mixed> $in
     * @return array{0: array<string, mixed>, 1: array<string, string>}
     */
    public function validate(array $in): array
    {
        $this->errors = [];
        $out = [];

        // Step 1 — services
        $out['services'] = $this->idList($in['services'] ?? null, 'services');
        if ($out['services'] === []) {
            $this->errors['services'] = "Please choose a service or select 'Not Sure Yet'.";
        }

        // Step 2 — idea
        $out['projectName'] = $this->optLine($in, 'projectName', 'Project name');
        $desc = Str::text($in['projectDescription'] ?? '');
        $min = Config::limit('projectDescriptionMin');
        $max = Config::limit('projectDescription');
        $meaningful = preg_replace('/[\s\p{P}]+/u', '', $desc) ?? '';
        if (Str::len($meaningful) < $min) {
            $this->errors['projectDescription'] = 'Please tell us a little more about your project.';
        } elseif (Str::len($desc) > $max) {
            $this->errors['projectDescription'] = "Please keep the description under {$max} characters.";
        }
        $out['projectDescription'] = $desc;
        $out['projectTypes'] = $this->idList($in['projectTypes'] ?? null, 'projectTypes');

        // Step 3 — goals (optional)
        $out['goals'] = $this->idList($in['goals'] ?? null, 'goals');

        // Step 4 — scope (optional single choices)
        $out['budgetRange'] = $this->optId($in['budgetRange'] ?? null, 'budgets', 'budgetRange');
        $out['timeline'] = $this->optId($in['timeline'] ?? null, 'timelines', 'timeline');
        $out['priority'] = $this->optId($in['priority'] ?? null, 'priorities', 'priority');

        // Step 5 — contact
        $name = Str::line($in['fullName'] ?? '');
        if (Str::len($name) < 2) {
            $this->errors['fullName'] = 'Please enter your full name.';
        } elseif (Str::len($name) > Config::limit('fullName')) {
            $this->errors['fullName'] = 'That name is too long.';
        }
        $out['fullName'] = $name;
        $out['email'] = $this->email($in['email'] ?? '');
        $out['companyName'] = $this->optLine($in, 'companyName', 'Company name');
        $out['website'] = $this->url($in['website'] ?? '');
        $out['phone'] = $this->phone($in['phone'] ?? '');
        $out['country'] = $this->optLine($in, 'country', 'Country');
        $out['preferredContact'] = $this->optId($in['preferredContact'] ?? null, 'contactMethods', 'preferredContact');
        if ($out['preferredContact'] === 'phone' && $out['phone'] === null && !isset($this->errors['phone'])) {
            $this->errors['phone'] = 'Add a phone number, or choose email as your preferred contact method.';
        }

        // Attribution — invalid values are dropped silently, never trusted.
        $out['sourcePage'] = $this->pattern($in['sourcePage'] ?? null, '#^/[A-Za-z0-9/_\-]*$#', Config::limit('sourcePage'));
        $out['sourceCta'] = $this->pattern($in['sourceCta'] ?? null, '/^[a-z0-9\-]+$/', Config::limit('sourceCta'));
        foreach (['utmSource', 'utmMedium', 'utmCampaign'] as $k) {
            $out[$k] = $this->pattern($in[$k] ?? null, '/^[A-Za-z0-9 _.\-]+$/', Config::limit('utm'));
        }

        // Protocol fields
        $key = $in['idempotencyKey'] ?? '';
        if (!is_string($key) || preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i', $key) !== 1) {
            $this->errors['_request'] = 'Invalid request.';
        }
        $out['idempotencyKey'] = is_string($key) ? strtolower($key) : '';

        return [$out, $this->errors];
    }

    /** @return string[] */
    private function idList(mixed $v, string $group): array
    {
        if ($v === null || $v === '') {
            return [];
        }
        if (!is_array($v) || count($v) > 20) {
            $this->errors[$group] = 'Invalid selection.';
            return [];
        }
        $allowed = Config::ids($group);
        $ids = [];
        foreach ($v as $id) {
            if (!is_string($id) || !in_array($id, $allowed, true)) {
                $this->errors[$group] = 'Invalid selection.';
                return [];
            }
            $ids[$id] = true;
        }
        return array_keys($ids);
    }

    private function optId(mixed $v, string $group, string $field): ?string
    {
        if ($v === null || $v === '') {
            return null;
        }
        if (!is_string($v) || !in_array($v, Config::ids($group), true)) {
            $this->errors[$field] = 'Invalid selection.';
            return null;
        }
        return $v;
    }

    /** @param array<string, mixed> $in */
    private function optLine(array $in, string $field, string $label): ?string
    {
        $v = Str::line($in[$field] ?? '');
        if ($v === '') {
            return null;
        }
        if (Str::len($v) > Config::limit($field)) {
            $this->errors[$field] = "{$label} is too long.";
        }
        return $v;
    }

    private function email(mixed $v): string
    {
        $v = Str::line($v);
        if ($v === '' || Str::len($v) > Config::limit('email') || filter_var($v, FILTER_VALIDATE_EMAIL) === false) {
            $this->errors['email'] = 'Enter a valid email address.';
            return $v;
        }
        // Lower-case the domain only; the local part is kept exactly as typed.
        $at = strrpos($v, '@');
        return substr($v, 0, $at + 1) . strtolower(substr($v, $at + 1));
    }

    private function url(mixed $v): ?string
    {
        $v = Str::line($v);
        if ($v === '') {
            return null;
        }
        $check = preg_match('#^https?://#i', $v) === 1 ? $v : 'https://' . $v;
        $host = parse_url($check, PHP_URL_HOST);
        if (
            Str::len($v) > Config::limit('website')
            || filter_var($check, FILTER_VALIDATE_URL) === false
            || !is_string($host) || !str_contains($host, '.')
        ) {
            $this->errors['website'] = 'Enter a valid website address, e.g. example.com.';
        }
        return $v; // stored as entered; never fetched by the server
    }

    private function phone(mixed $v): ?string
    {
        $v = Str::line($v);
        if ($v === '') {
            return null;
        }
        $digits = preg_replace('/\D/', '', $v) ?? '';
        if (
            Str::len($v) > Config::limit('phone')
            || preg_match('/^\+?[0-9\s().\-]+$/', $v) !== 1
            || strlen($digits) < 6 || strlen($digits) > 15
        ) {
            $this->errors['phone'] = 'Enter a valid phone number, including the country code if outside your region.';
        }
        return $v;
    }

    private function pattern(mixed $v, string $re, int $max): ?string
    {
        if (!is_string($v) || $v === '' || strlen($v) > $max || preg_match($re, $v) !== 1) {
            return null;
        }
        return $v;
    }
}
