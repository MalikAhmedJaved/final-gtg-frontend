<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ config('app.name', 'Calvary Connect Church') }}</title>
</head>

<body>
  <div style="margin:auto;max-width:80%;padding-bottom:100px;">
    <!-- Header Section -->
    <div
      style="background-color:white;display:flex;flex-direction: row;justify-items: center;justify-content: center;max-width: 100%;padding: 10px 50px;">
      <a href="{{ route('home') }}" style="width:fit-content">
        <img style="max-width: 200px;" src="{{ asset('/android-chrome-192x192.png') }}" alt="">
      </a>
    </div>

    @yield('content')

    <footer
      style="background-color: black;display: flex;flex-direction: column;align-items: center;justify-items: center;gap: 15px;padding-top: 15px;color: white;">
      <div style="display: flex;gap: 15px;margin: auto;">
        <a style="color: white; text-decoration: none;" onMouseOver="this.style.color='gainsboro'"
          href="{{ route('home') }}">Home</a>
        <a style="color: white; text-decoration: none;" onMouseOver="this.style.color='gainsboro'"
          href="{{ route('services') }}">Our Services</a>
        <a style="color: white; text-decoration: none;" onMouseOver="this.style.color='gainsboro'"
          href="{{ route('tutorials') }}">Tutorials</a>
        <a style="color: white; text-decoration: none;" onMouseOver="this.style.color='gainsboro'"
          href="{{ route('contact') }}">Contact Us</a>
      </div>
      <p style="text-align: center;">Glory To God Miami © {{ date("Y") }} All right reserved.</p>
    </footer>

  </div>
</body>

</html>
