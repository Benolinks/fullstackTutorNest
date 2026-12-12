<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;

class RegisteredUserController extends Controller
{
    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): Response
    {
        $request->validate([
            'role' => ['required', 'string', 'max:255'],
            'name' => ['required', 'string', 'max:255'],
            'mobile' => ['required', 'string', 'max:255'],
            'cityArea' => ['required', 'string', 'max:255'],
            'certificateFile' => ['required', 'file', 'max:2048'],
            'profileImage' => ['required', 'image', 'max:2048'],
            'agreeTerms' => ['required', 'accepted'],
            'agreePrivacy' => ['required', 'accepted'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:'.User::class],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

         $certificatePath = $request->file('certificateFile')->store('certificate', 'public');
         $imagePath = $request->file('profileImage')->store('image', 'public');

        $user = User::create([
            'role' => $request->role,
            'name' => $request->name,
            'mobile' => $request->mobile,
            'agreeTerms' => $request->agreeTerms,
            'agreePrivacy' => $request->agreePrivacy,
            'cityArea' => $request->cityArea,
            'profileImage' => $imagePath,
            'certificateFile' => $certificatePath,
            'email' => $request->email,
            'password' => Hash::make($request->string('password')),
        ]);

        event(new Registered($user));

        Auth::login($user);

        return response()->noContent();
    }
}
