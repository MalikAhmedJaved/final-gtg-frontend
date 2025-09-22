import { Link, usePage } from "@inertiajs/react";
import React from "react";
import { useTranslation } from "react-i18next";

const DesktopMenu = () => {
    const { t } = useTranslation();
    const { component } = usePage();

    return (
        <div className="desktop-menu">
            <Link
                href={route("home")}
                className={"!pl-8 " + (component == "Home" ? "nav-active" : "")}
            >
                {t("Menu.Home")}
            </Link>
            <Link
                href={route("services")}
                className={"" + (component == "Services" ? "nav-active" : "")}
            >
                {t("Menu.Our Services")}
            </Link>
            <Link
                href={route("ppec-staff")}
                className={"" + (component == "PpecStaff" ? "nav-active" : "")}
            >
                {t("Menu.PPEC Staff")}
            </Link>
            <Link
                href={route("nursing-team")}
                className={
                    "" + (component == "NursingTeam" ? "nav-active" : "")
                }
            >
                {t("Menu.Nursing Team")}
            </Link>
            <Link
                href={route("therapy-team")}
                className={
                    "" + (component == "TherapyTeam" ? "nav-active" : "")
                }
            >
                {t("Menu.Therapy Team")}
            </Link>
            <Link
                href={route("aba-team")}
                className={"" + (component == "AbaTeam" ? "nav-active" : "")}
            >
                {t("Menu.Aba Team")}
            </Link>
            <Link
                href={route("tutorials")}
                className={"" + (component == "Tutorials" ? "nav-active" : "")}
            >
                {t("Menu.Tutorials")}
            </Link>
            <Link
                href={route("contact")}
                className={"" + (component == "ContactUs" ? "nav-active" : "")}
            >
                {t("Menu.Contact Us")}
            </Link>
            <Link
                href={route("fort-lauderdale")}
                className={
                    "!pr-8 " +
                    (component == "FortLauderdale" ? "nav-active" : "")
                }
            >
                {t("Menu.Fort Lauderdale")}
            </Link>
			<Link
				href={route("location")}
				className={
					"" + (component == "Location" ? "nav-active" : "")
				}
			>
				{t("Menu.Location")}
			</Link>
        </div>
    );
};

export default DesktopMenu;
