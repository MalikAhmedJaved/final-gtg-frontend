<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Mail\ContactMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Validator;
use Illuminate\Routing\Controller as BaseController;
use Illuminate\Support\Facades\App;

class MainController extends BaseController
{
	//Controller for homepage
	public function home()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$homepage = Cache::remember('homepage_' . $locale, 600, function () use ($locale) {
			$response = Http::strapi()->get("api/home-page?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"];
			return array(
				"why_us" => $response["WhyUs"],
				"what_we_do" => $response["WhatWeDo"],
				"mission_vision_values" => $response["MissionVisionValues"]["MissionValuesElement"],
				"our_services" => $response["our_services"],
				"faq" => $response["Faq"]["FaqElement"],
			);
		});

		return Inertia::render("Home", ['homepage' => $homepage]);
	}

	//Controller for services page
	public function services()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$services = Cache::remember('services_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/services?locale=" . $locale . "&populate=deep")->json()["data"];
		});

		return Inertia::render("Services", ["services" => $services]);
	}

	//Controller for PPEC Staff page
	public function ppec_staff()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$ppec_staff = Cache::remember('ppec_staff_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/ppec-staffs?locale=" . $locale . "&populate=deep")->json()["data"];
		});

		return Inertia::render("PpecStaff", ["ppec_staff" => $ppec_staff]);
	}

	//Controller for Therapy Team Page
	public function therapy_team()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$therapy_team = Cache::remember('therapy_team_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/therapy-team-members?locale=" . $locale . "&populate=deep")->json()["data"];
		});

		return Inertia::render("TherapyTeam", ["therapy_team" => $therapy_team]);
	}

	//Controller for Therapy Team Page
	public function nursing_staff()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$nursing_staff = Cache::remember('nursing_staff_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/nursing-staffs?locale=" . $locale . "&populate=deep")->json()["data"];
		});

		$nursing_team_pic = Cache::remember('nursing_team_pic_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/nursing-team-page?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"]["team_pic"]["data"]["attributes"]["url"];
		});

		return Inertia::render("NursingTeam", ["nursing_team" => $nursing_staff, "team_pic" => $nursing_team_pic]);
	}

	//Controller for ABA Team's Page
	public function aba_team()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$aba_team = Cache::remember('aba_team_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/aba-teams?locale=" . $locale . "&populate=deep")->json()["data"];
		});

		$presentation = Cache::remember('aba_presentation_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/aba-team-page?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"];
		});

		return Inertia::render("AbaTeam", ["aba_team" => $aba_team, "presentation" => $presentation]);
	}

	// Controller for Tutorials Page
	public function tutorials()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$tutorials = Cache::remember('tutorials_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/tutorials?locale=" . $locale . "&populate=deep&pagination[pageSize]=50")->json()["data"];
		});

		return Inertia::render("Tutorials", ["tutorials" => $tutorials]);
	}

	// Controller for Fort Lauderdale Location Page
	public function fort_lauderdale()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$response = Cache::remember('fort_lauderdale_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/fort-lauderdale-location?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"];
		});

		return Inertia::render("FortLauderdale", ["data" => $response]);
	}

	// Controller for Contact Page
	public function contact()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$response = Cache::remember('contact_page_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/contact-page?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"];
		});

		return Inertia::render("ContactUs", ["data" => $response]);
	}

	// Controller for Thank You Page
	public function thanks()
	{
		return Inertia::render("Thanks");
	}

	// Controller for Privacy Policy Page
	public function privacy_policy()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$response = Cache::remember('privacy_policy_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/privacy-policy?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"];
		});

		return Inertia::render("PrivacyPolicy", ["policies" => $response["policies"]]);
	}

	//Controller for Terms Conditions Page
	public function terms_conditions()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$response = Cache::remember('terms_conditions_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/term?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"];
		});

		return Inertia::render("TermsAndConditions", ["terms" => $response]);
	}


	// Controller for contact form submission validation
	public function form_submitted(Request $request)
	{

		$validator = Validator::make($request->all(), [
			'name' => 'required|string',
			'email' => 'required|email',
			'phone' => 'required|string',
			'child_year' => 'required|string',
			'diagnosis' => 'required|string',
			'medication' => 'required|string',
			'location' => 'required|string',
			'message' => 'required|string'
		]);

		if ($validator->fails()) {
			$message = ["error" => $validator->errors()->first('name', ':message')];
		} else {
			$datas = array(
				'name' => $request->name,
				'email' => $request->email,
				'phone' => $request->phone,
				'child_year' => $request->child_year,
				'diagnosis' => $request->service,
				'medication' => $request->medication,
				'location' => $request->location,
				'message' => $request->message,
			);
			Mail::to("info@glorytogodmiami.com")->queue(new ContactMail($datas));
			$message = ["message" => "Contact form submitted successfully. You'll be contacted soon."];
		}
		return back()->with($message);
	}



// Cache clearing method for CMS content updates
// public function clearContentCache($contentType = null)
// {
// 	$locales = ['en', 'es-ES', 'bah'];
	
// 	if ($contentType) {
// 		// Clear specific content type
// 		foreach ($locales as $locale) {
// 			Cache::forget($contentType . '_' . $locale);
// 		}
// 	} else {
// 		// Clear all content cache
// 		foreach ($locales as $locale) {
// 			Cache::forget('homepage_' . $locale);
// 			Cache::forget('services_' . $locale);
// 			Cache::forget('ppec_staff_' . $locale);
// 			Cache::forget('therapy_team_' . $locale);
// 			Cache::forget('nursing_staff_' . $locale);
// 			Cache::forget('aba_team_' . $locale);
// 			Cache::forget('tutorials_' . $locale);
// 			Cache::forget('fort_lauderdale_' . $locale);
// 			Cache::forget('contact_page_' . $locale);
// 			Cache::forget('privacy_policy_' . $locale);
// 			Cache::forget('terms_conditions_' . $locale);
// 		}
// 	}
	
// 	return response()->json(['message' => 'Cache cleared successfully']);
// }



	//Private functions

	private function getStrapiLocale($locale)
	{
		$locales = array(
			"en" => "en",
			"es" => "es-ES",
			"ht" => "bah"
		);

		return $locales[$locale];
	}


	// Controller for generic Location Page
	public function location()
	{
		$locale = $this->getStrapiLocale(App::getLocale());

		$response = Cache::remember('location_' . $locale, 600, function () use ($locale) {
			return Http::strapi()->get("api/location-new?locale=" . $locale . "&populate=deep")->json()["data"]["attributes"];
		});

		return Inertia::render("Location", ["data" => $response]);
	}
}
