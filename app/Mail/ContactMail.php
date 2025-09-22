<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactMail extends Mailable
{
    use Queueable, SerializesModels;
    public $datas;

    /**
     * Create a new message instance.
     *
     * @return void
     */
    public function __construct(array $infos)
    {
        $this->datas = $infos;

    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    {
        $mail = $this->from('noreply@glorytogodmiami.com', 'Glory To God Miami')
            ->subject('Glory To God Miami | Contact Form')
            ->view("mail.contact");
        return $mail;

    }
}
