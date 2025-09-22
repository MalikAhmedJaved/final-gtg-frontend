<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title inertia>{{ config('app.name', 'Glory To God PPEC') }}</title>
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <link rel="manifest" href="/site.webmanifest">

    <meta name="image" content={{ asset('home_cover.png') }} inertia />
    <meta name="twitter:image:src" content={{ asset('home_cover.png') }} inertia />
    <meta property="og:image" content={{ asset('home_cover.png') }} inertia />
    <link rel="canonical" href="https://glorytogodmiami.com/">


    <meta name="description"
        content="Glory to God PPEC is a Prescribed Pediatric Extended Care Facility that offers free nursing and therapy services to families with medically fragile infants and children. Our facility is dedicated to providing top-notch care and support to children in need, while also honoring God in everything we do."
        inertia />

    <meta name="keywords"
        content="Glory to god, PPEC, Miami, Prescribed Pediatric Extended Care Facility, child care, children with disabilities, children special medical needs" />
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" inertia>


    <link rel="alternate" href="https://glorytogodmiami.com/" hreflang="x-default">
    <link rel="alternate" href="https://glorytogodmiami.com/en" hreflang="en-us">
    <link rel="alternate" href="https://glorytogodmiami.com/es" hreflang="es-es">
    <link rel="alternate" href="https://glorytogodmiami.com/ht" hreflang="ht-ht">

    <!-- Google Tag Manager -->
    <script>
        (function(w, d, s, l, i) {
            w[l] = w[l] || [];
            w[l].push({
                'gtm.start': new Date().getTime(),
                event: 'gtm.js'
            });
            var f = d.getElementsByTagName(s)[0],
                j = d.createElement(s),
                dl = l != 'dataLayer' ? '&l=' + l : '';
            j.async = true;
            j.src =
                'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
            f.parentNode.insertBefore(j, f);
        })(window, document, 'script', 'dataLayer', 'GTM-KN8X5D8J');
    </script>
    <!-- End Google Tag Manager -->

    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KN8X5D8J" height="0" width="0"
            style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->

    @inertia

    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-R9FTV9MM92"></script>
    <script>
        window.dataLayer = window.dataLayer || [];

        function gtag() {
            dataLayer.push(arguments);
        }
        gtag('js', new Date());

        gtag('config', 'G-R9FTV9MM92');
    </script>
</body>

</html>
