<?php

use App\Http\Middleware\Language;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MainController;
use Illuminate\Support\Facades\Session;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
  return redirect()->route("home", ['locale' => Session::get('language') ?? "en"]);
});
Route::get('/faqs', function () {
  return redirect()->route("home", ['locale' => Session::get('language') ?? "en"]);
});
Route::get('/faq', function () {
  return redirect()->route("home", ['locale' => Session::get('language') ?? "en"]);
});
Route::get('/about-us', function () {
  return redirect()->route("services", ['locale' => Session::get('language') ?? "en"]);
});
Route::get('/thanks', function () {
  return redirect()->route("thanks", ['locale' => Session::get('language') ?? "en"]);
});
Route::get("sitemap.xml", function () {
  return \Illuminate\Support\Facades\Redirect::to('sitemap.xml');
});


Route::group(['prefix' => '/{locale}', 'middleware' => Language::class], function ($locale) {
  Route::get('/', [MainController::class, "home"])->name("home");
  Route::get('/services', [MainController::class, "services"])->name("services");
  Route::get('/ppec-staff', [MainController::class, "ppec_staff"])->name("ppec-staff");
  Route::get('/nursing-team', [MainController::class, "nursing_staff"])->name("nursing-team");
  Route::get('/therapy-team', [MainController::class, "therapy_team"])->name("therapy-team");
  Route::get('/aba-team', [MainController::class, "aba_team"])->name("aba-team");
  Route::get('/tutorials', [MainController::class, "tutorials"])->name("tutorials");
  Route::get('/fort-lauderdale-location', [MainController::class, "fort_lauderdale"])->name("fort-lauderdale");
  Route::get('/contact', [MainController::class, "contact"])->name("contact");
  Route::post('/contact-submitted', [MainController::class, "form_submitted"])->name("contact.submitted");
  Route::get('/privacy-policy', [MainController::class, "privacy_policy"])->name("privacy-policy");
  Route::get('/terms-conditions', [MainController::class, "terms_conditions"])->name("terms-conditions");
  Route::get('/thanks', [MainController::class, "thanks"])->name("thanks");
  Route::get('/location', [MainController::class, "location"])->name("location");
  Route::fallback(function () {
    return redirect()->route("home", ['locale' => Session::get('language') ?? "en"]);
  });
});
