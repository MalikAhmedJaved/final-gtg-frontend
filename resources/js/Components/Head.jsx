import { Head as SeoHead, usePage } from "@inertiajs/react";
import React from "react";
import Favicon from "../../images/logo.png";
import { useTranslation } from "react-i18next";

const Head = ({ children, title, description = "", keywords = "" }) => {
    const { url } = usePage();
    const { app } = usePage().props;
    const { t } = useTranslation();

    return (
        <SeoHead>
            <meta charset="UTF-8" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            />
            <title>{t(`Menu.${title}`)}</title>
            <meta
                name="description"
                content={
                    description
                        ? description
                        : "Glory to God PPEC is the largest Prescribed Pediatric Extended Care Facility located in miami that offers nursing and therapy services to families with medically fragile infants and children. Our facility is dedicated to providing top-notch care and support to children in need, while also honoring God in everything we do."
                }
            />
            <link rel="icon" type="image/x-icon" href={Favicon} />

            <meta name="name" content={t(`Menu.${title}`)} />
            <meta name="image" content={Favicon} />

            {/* Twitter Card data */}
            <meta name="twitter:card" content={app.name} />
            <meta name="twitter:site" content={app.name} />
            <meta name="twitter:creator" content={app.name} />
            <meta name="twitter:title" content={t(`Menu.${title}`)} />
            <meta
                name="twitter:description"
                content={
                    description
                        ? description
                        : "Glory to God PPEC is the largest Prescribed Pediatric Extended Care Facility located in miami that offers nursing and therapy services to families with medically fragile infants and children. Our facility is dedicated to providing top-notch care and support to children in need, while also honoring God in everything we do."
                }
            />
            <meta name="twitter:image:src" content={Favicon} />

            {/* Open Graph data */}
            <meta property="og:title" content={t(`Menu.${title}`)} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={app.url + url} />
            <meta
                property="og:description"
                content={
                    description
                        ? description
                        : "Glory to God PPEC is the largest Prescribed Pediatric Extended Care Facility located in miami that offers nursing and therapy services to families with medically fragile infants and children. Our facility is dedicated to providing top-notch care and support to children in need, while also honoring God in everything we do."
                }
            />
            <meta property="og:site_name" content={app.name} />
            <meta property="og:image" content={Favicon} />

            <meta
                name="keywords"
                content={
                    keywords
                        ? keywords
                        : "Glory to god, Miami, PPEC, Prescribed Pediatric Extended Care Facility, child care, children with disabilities, children special medical needs"
                }
            />

            {children}
        </SeoHead>
    );
};

export default Head;
