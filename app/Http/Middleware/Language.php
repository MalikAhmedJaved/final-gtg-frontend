<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Session;

class Language
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next)
    {
        $acceptedLanguages = array("en", "ht", "es");

        // Get the locale from the request
        $locale = $request->route('locale');
        
        if (in_array($locale, $acceptedLanguages)) {
            Session::put('language', $locale);
        } else {
            // Default to English if no valid locale
            Session::put('language', 'en');
        }

        // Set the application locale
        if (Session::get('language') != App::getLocale()) {
            App::setLocale(Session::get('language'));
        }

        // Set URL defaults for locale
        URL::defaults(['locale' => Session::get('language') ?? 'en']);

        return $next($request);
    }
}
