<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureEmailVerifiedOtp
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (! $request->user() || is_null($request->user()->email_verified_at)) {
            return $request->expectsJson()
                    ? response()->json(['message' => 'Your email address is not verified.'], 409)
                    : redirect()->route('verification.notice');
        }

        return $next($request);
    }
}
