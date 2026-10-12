<?php
declare(strict_types=1);

defined('BSI_INQUIRY') || exit;

/**
 * Transparent, internal-only lead qualification score — a follow-up prioritisation aid.
 * It does not predict revenue or conversion. Computed on the server from validated data;
 * any score sent by the browser is ignored. Adjust the weights below as the team prefers.
 */
final class LeadScore
{
    public const WEIGHTS = [
        'clear_description' => 2, // description of 120+ meaningful characters
        'business_goal' => 2,     // at least one goal other than "Other"
        'budget_identified' => 1, // a budget range other than "Not sure yet"
        'timeline_defined' => 1,  // a timeline other than "Flexible" / "Still exploring"
        'company_or_site' => 1,   // company name or website provided
        'related_services' => 1,  // two or more concrete services selected
    ];

    /**
     * @param array<string, mixed> $d validated inquiry data
     * @return array{score: int, breakdown: array<string, int>}
     */
    public static function compute(array $d): array
    {
        $meaningful = preg_replace('/[\s\p{P}]+/u', '', (string) $d['projectDescription']) ?? '';
        $concrete = array_diff($d['services'], ['not-sure']);
        $hits = [
            'clear_description' => Str::len($meaningful) >= 120,
            'business_goal' => array_diff($d['goals'], ['other']) !== [],
            'budget_identified' => $d['budgetRange'] !== null && $d['budgetRange'] !== 'not-sure',
            'timeline_defined' => $d['timeline'] !== null && !in_array($d['timeline'], ['flexible', 'exploring'], true),
            'company_or_site' => $d['companyName'] !== null || $d['website'] !== null,
            'related_services' => count($concrete) >= 2,
        ];
        $breakdown = [];
        foreach ($hits as $rule => $hit) {
            if ($hit) {
                $breakdown[$rule] = self::WEIGHTS[$rule];
            }
        }
        return ['score' => array_sum($breakdown), 'breakdown' => $breakdown];
    }
}
