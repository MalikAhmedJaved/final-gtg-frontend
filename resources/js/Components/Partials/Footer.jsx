import { Link } from '@inertiajs/react';
import React from 'react';
import Logo from '../Elements/Logo';
import {FaFacebook, FaInstagram, FaTwitter, FaYoutube} from "react-icons/fa";
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div className='border-t border-black'>
      <div className='container mx-auto pt-16 pb-10 md:pt-14 md:pb-20'>
        <div className='max-w-[94%] mx-auto relative flex flex-col md:flex-row gap-10 justify-between'>
          <div className='uppercase text-sm md:text-base flex flex-col gap-10 md:flex-row order-2 md:order-none'>
            <div className='absolute top-0 left-3 md:relative fit-element flex flex-col gap-5 items-center justify-center'>
              <a href="https://instagram.com/glorytogodmiami?igshid=YmMyMTA2M2Y=" target='_blank' className='fit-element'>
                <FaInstagram className='social-icon' />
              </a>
              <a href="https://www.facebook.com/gtgppec?mibextid=LQQJ4d" target='_blank' className='fit-element'>
                <FaFacebook className='social-icon' />
              </a>
              <a href="https://www.youtube.com/channel/UC4zw5oAn1QGFGcGCscPOeww" target='_blank' className='fit-element'>
                <FaYoutube className='social-icon' />
              </a>
            </div>
            <div className='flex flex-col gap-5 items-center md:items-start justify-center text-sm'>
              <Link href={route("privacy-policy")} className='fit-element'>{t("Menu.Privacy Policy")}</Link>
              <Link href={route("terms-conditions")} className='fit-element'>{t("Menu.Terms and conditions")}</Link>
            </div>
          </div>
          <div className='flex flex-col items-center justify-between gap-5 order-last md:order-none'>
            <div className='h-full flex items-center justify-center'>
              <Logo />
            </div>
            <p className='fit-element text-xs md:text-sm whitespace-nowrap flex-1'>Copyright © {new Date().getFullYear()} Glory To God PPEC</p>
          </div>
          <div className='flex flex-col items-center md:items-end justify-between gap-10 md:gap-12 uppercase text-sm xl:pr-8'>
            <h5 className='fit-element text-lg font-semibold'>{t("Title.Quick links")}</h5>
            <div className='flex flex-col gap-5 md:gap-7 fit-element items-center md:items-end'>
              <Link href={route("home")} className='fit-element'>{t("Menu.Home")}</Link>
              <Link href={route("services")} className='fit-element'>{t("Menu.Our Services")}</Link>
              <Link href={route("contact")} className='fit-element'>{t("Menu.Contact Us")}</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;