<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class AdminUserController extends Controller
{
    // List users with optional search and pagination
    public function index(Request $request)
    {
        $query = User::with('profile')
            ->withCount('passwordEntries')
            ->where('role', 'participant')
            ->latest();

        if ($request->filled('search')) {
            $search = $request->input('search');

            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%");
            });
        }

        return response()->json(
            $query->paginate(10)
        );
    }

    // View one user's details
    public function show(User $user)
    {
        $user->load('profile');

        return response()->json([
            'data' => $user,
        ]);
    }

    // Delete a participant account
    public function destroy(Request $request, User $user)
    {
        if ($request->user()->id === $user->id) {
            return response()->json([
                'message' => 'You cannot delete your own account.',
            ], 403);
        }

        if ($user->role !== 'participant') {
            return response()->json([
                'message' => 'Admin accounts cannot be deleted here.',
            ], 403);
        }

        $user->delete();

        return response()->json([
            'message' => 'User deleted successfully.',
        ]);
    }
}
