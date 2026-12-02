<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;

class AdminDashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'data' => [
                'total_users' => User::count(),

                'total_participants' => User::where(
                    'role',
                    'participant'
                )->count(),

                'total_admins' => User::where(
                    'role',
                    'admin'
                )->count(),

                'recent_registrations' => User::latest()
                    ->take(5)
                    ->get([
                        'id',
                        'name',
                        'email',
                        'role',
                        'created_at',
                    ]),
            ],
        ]);
    }
}
