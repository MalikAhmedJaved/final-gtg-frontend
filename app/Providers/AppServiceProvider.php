<?php

namespace App\Providers;

use Inertia\Inertia;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        Inertia::share('app', [
            'name' => config('app.name'),
            'url' => config('app.url'),
            'strapiBase' => config('strapi.url', 'http://localhost:1337')
        ]);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Http::macro('strapi', function () {
            $token = config('strapi.token');
            $url = config('strapi.url', 'http://localhost:1337');
            
            $http = Http::baseUrl($url);
            
            if ($token) {
                $http = $http->withHeaders([
                    'Authorization' => 'Bearer ' . $token,
                ]);
            }
            
            return $http;
        });
    }
}
