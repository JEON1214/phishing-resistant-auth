<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminExportController extends Controller
{
    public function exportParticipant(User $user): StreamedResponse
    {
        // Only participant accounts can be exported.
        abort_unless($user->role === 'participant', 404);

        $user->load(['profile', 'passwordEntries']);

        return response()->streamDownload(function () use ($user) {
            $handle = fopen('php://output', 'w');

            // UTF-8 BOM for spreadsheet compatibility
            fwrite($handle, "\xEF\xBB\xBF");

            // CSV headers
            fputcsv($handle, [
                'Full Name',
                'Contact Number',
                'Email Address',
                'Address',
                'Gender',
                'Vault Title',
                'Simulated Username',
                'Simulated Password',
                'Website URL',
            ], ',', '"', '');

            $profile = $user->profile;

            // Include participant information even without vault entries.
            if ($user->passwordEntries->isEmpty()) {
                fputcsv($handle, [
                    $this->safeCsvValue($user->name),
                    $this->safeCsvValue($profile?->contact_number),
                    $this->safeCsvValue($user->email),
                    $this->safeCsvValue($profile?->address),
                    $this->safeCsvValue($profile?->gender),
                    '',
                    '',
                    '',
                    '',
                ], ',', '"', '');
            } else {
                // One row for every saved simulated vault entry.
                foreach ($user->passwordEntries as $entry) {
                    fputcsv($handle, [
                        $this->safeCsvValue($user->name),
                        $this->safeCsvValue($profile?->contact_number),
                        $this->safeCsvValue($user->email),
                        $this->safeCsvValue($profile?->address),
                        $this->safeCsvValue($profile?->gender),
                        $this->safeCsvValue($entry->title),
                        $this->safeCsvValue($entry->username),
                        $this->safeCsvValue($entry->password),
                        $this->safeCsvValue($entry->website_url),
                    ], ',', '"', '');
                }
            }

            fclose($handle);

        }, 'vaultify-participant-' . $user->id . '-' . now()->format('Y-m-d') . '.csv', [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    // Prevent spreadsheet formula injection.
    private function safeCsvValue(?string $value): string
    {
        $value ??= '';

        if (preg_match('/^[\s]*[=+\-@]/', $value)) {
            return "'" . $value;
        }

        return $value;
    }
}
