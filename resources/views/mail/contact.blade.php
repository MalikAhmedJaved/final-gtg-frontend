@extends('mail.layout')

@section('content')
    <div
        style="background: url('{{ asset('assets/images/car_test.png') }}') no-repeat; background-position: bottom; background-size:cover; height:350px;">
        <div
            style="background-color: rgba(0, 0, 0, 0.7); color: white; height: 100%; display: flex;
      flex-direction: column; justify-content: center; justify-items: center; text-align: center; gap: 15px;">
            <h3 style="font-size: 50px;"> New Contact Form Submission Mail </h3>
        </div>
    </div>

    <div style="padding-bottom: 50px;">
        <p style="margin: auto;max-width: 90%; padding-top:50px;">
            Below are the informations entered:
        </p>

        <div
            style="display: flex; gap: 5px; flex-direction: column; margin: auto;
      max-width: 90%; padding-top: 50px; justify-content: space-between;">
            <div> <strong>Customer Name :</strong> {{ $datas['name'] }}</div>
            <div> <strong>Customer Email:</strong> {{ $datas['email'] }}</div>
            <div> <strong>Customer Phone number:</strong> {{ $datas['phone'] }}</div>
            <div> <strong>Child year:</strong> {{ $datas['child_year'] }}</div>
            <div> <strong>Diagnosis Choosen:</strong> {{ $datas['diagnosis'] }}</div>
            <div> <strong>Have Medicaid?:</strong> {{ $datas['medication'] }}</div>
            <div> <strong>Choosen Location:</strong> {{ $datas['location'] }}</div>
            <div> <strong>Message:</strong> {{ $datas['message'] }}</div>
        </div>
    </div>
@endsection
