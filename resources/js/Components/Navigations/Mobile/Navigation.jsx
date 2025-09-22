import * as React from "react";
import { motion } from "framer-motion";
import { MenuItem } from "./MenuItem";
import Logo from "@/Components/Elements/Logo";
import enIcon from "../../../../images/lang/en.svg";
import esIcon from "../../../../images/lang/es.svg";
import htIcon from "../../../../images/lang/ht.svg";
import { useTranslation } from "react-i18next";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const variants = {
    open: {
        transition: { staggerChildren: 0.07, delayChildren: 0.2 },
    },
    closed: {
        transition: { staggerChildren: 0.05, staggerDirection: -1 },
    },
};

export const Navigation = () => {
    const { t } = useTranslation();

    const items = [
        {
            title: t("Menu.Home"),
            link: route("home"),
        },
        {
            title: t("Menu.Our Services"),
            link: route("services"),
        },
        {
            title: t("Menu.PPEC Staff"),
            link: route("ppec-staff"),
        },
        {
            title: t("Menu.Nursing Team"),
            link: route("nursing-team"),
        },
        {
            title: t("Menu.Therapy Team"),
            link: route("therapy-team"),
        },
        {
            title: t("Menu.Aba Team"),
            link: route("aba-team"),
        },
        {
            title: t("Menu.Tutorials"),
            link: route("tutorials"),
        },
        {
            title: t("Menu.Contact Us"),
            link: route("contact"),
        },
        {
            title: t("Menu.Fort Lauderdale"),
            link: route("fort-lauderdale"),
        },
        {
            title: t("Menu.Location"),
            link: route("location"),
        },
    ];

    return (
        <motion.ul variants={variants} className="mobileNavigation">
            <div className="logo">
                <Logo className="max-w-[100px]" />
            </div>

            {items.map((item) => (
                <MenuItem item={item} key={item.title} />
            ))}

            <div className="flex flex-col items-center justify-center gap-7">
                <div className="langs">
                    <a
                        href={route(route().current(), { locale: "en" })}
                        className="fit-element"
                    >
                        <img className="w-8" src={enIcon} alt="English Icon" />
                    </a>
                    <a
                        href={route(route().current(), { locale: "es" })}
                        className="fit-element"
                    >
                        <img className="w-8" src={esIcon} alt="Spanish Icon" />
                    </a>
                    <a
                        href={route(route().current(), { locale: "ht" })}
                        className="fit-element"
                    >
                        <img className="w-8" src={htIcon} alt="Creole Icon" />
                    </a>
                </div>

                <div className="flex items-center justify-center gap-3">
                    <a
                        href="https://instagram.com/glorytogodmiami?igshid=YmMyMTA2M2Y="
                        target="_blank"
                        className="fit-element"
                    >
                        <FaInstagram className="social-icon text-2xl" />
                    </a>
                    <a
                        href="https://www.facebook.com/gtgppec?mibextid=LQQJ4d"
                        target="_blank"
                        className="fit-element"
                    >
                        <FaFacebook className="social-icon text-2xl" />
                    </a>
                    <a
                        href="https://www.youtube.com/channel/UC4zw5oAn1QGFGcGCscPOeww"
                        className="fit-element"
                    >
                        <FaYoutube className="social-icon text-2xl" />
                    </a>
                </div>
            </div>
        </motion.ul>
    );
};
