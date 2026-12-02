<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\PasswordEntry;

class PasswordEntryController extends Controller
{
    // Display the authenticated user's vault entries.
    public function index(Request $request)
    {
        $entries = $request->user()
            ->passwordEntries()
            ->latest()
            ->get();

        return response()->json($entries);
    }

    // Save a new dummy vault entry.
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'username' => 'required|string|max:255',
            'password' => 'required|string|max:255',
            'website_url' => 'nullable|url|max:255',
            'notes' => 'nullable|string',
        ]);

        $entry = $request->user()
            ->passwordEntries()
            ->create($validated);

        return response()->json([
            'message' => 'Vault entry created successfully.',
            'entry' => $entry,
        ], 201);
    }

    // Display one entry belonging to the authenticated user.
    public function show(Request $request, $id)
    {
        $entry = $request->user()
            ->passwordEntries()
            ->findOrFail($id);

        return response()->json($entry);
    }

    // Update an existing vault entry.
    public function update(Request $request, $id)
    {
        $entry = $request->user()
            ->passwordEntries()
            ->findOrFail($id);

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'username' => 'sometimes|required|string|max:255',
            'password' => 'sometimes|required|string|max:255',
            'website_url' => 'sometimes|nullable|url|max:255',
            'notes' => 'sometimes|nullable|string',
        ]);

        $entry->update($validated);

        return response()->json([
            'message' => 'Vault entry updated successfully.',
            'entry' => $entry,
        ]);
    }

    // Delete a vault entry.
    public function destroy(Request $request, $id)
    {
        $entry = $request->user()
            ->passwordEntries()
            ->findOrFail($id);

        $entry->delete();

        return response()->json([
            'message' => 'Vault entry deleted successfully.',
        ]);
    }
}
