<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class UserProfileController extends Controller
{
    public function show(Request $request)
    {
        $profile = $request->user()
            ->profile()
            ->firstOrCreate([]);

        return response()->json([
            'data' => $profile,
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'contact_number' => ['sometimes', 'nullable', 'string', 'max:30'],
            'address' => ['sometimes', 'nullable', 'string', 'max:1000'],
            'gender' => ['sometimes', 'nullable', 'string', 'max:50'],
        ]);

        $profile = $request->user()
            ->profile()
            ->firstOrCreate([]);

        $profile->fill($validated);
        $profile->save();

        return response()->json([
            'message' => 'Profile updated successfully.',
            'data' => $profile,
        ]);
    }
}
