import React from "react";
import { useTranslation } from "react-i18next";
import enIcon from "../../../images/lang/en.svg";
import esIcon from "../../../images/lang/es.svg";
import htIcon from "../../../images/lang/ht.svg";

const TitlePart = ({ title, headerDesc }) => {
    const { t } = useTranslation();

    return (
        <div className="max-w-[90%] xl:max-w-[80%] mx-auto flex flex-col lg:flex-row gap-10 xl:gap-10 pt-44">
            <div className="flex md:hidden items-center justify-center">
                <div className="flex fit-element gap-5">
                    <a
                        href={route(route().current(), { locale: "en" })}
                        className="fit-element"
                    >
                        <img className="w-7" src={enIcon} alt="English Icon" />
                    </a>
                    <a
                        href={route(route().current(), { locale: "es" })}
                        className="fit-element"
                    >
                        <img className="w-7" src={esIcon} alt="Spanish Icon" />
                    </a>
                    <a
                        href={route(route().current(), { locale: "ht" })}
                        className="fit-element"
                    >
                        <img className="w-7" src={htIcon} alt="Creole Icon" />
                    </a>
                </div>
            </div>

            {headerDesc ? (
                <div className="flex flex-col gap-5">
                    <h1 className="flex-1 text-5xl md:text-6xl leading-[60px] md:leading-[75px] text-center lg:text-left lg:px-10 uppercase">
                        {t(`Menu.${title}`)}
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-center lg:text-left lg:px-10 uppercase">
                        {/* {t(`Text.${headerDesc}`)} */}
                        {headerDesc}
                    </p>
                </div>
            ) : (
                <h1 className="flex-1 text-5xl md:text-6xl leading-[60px] md:leading-[75px] text-center lg:text-left lg:px-10 uppercase">
                    {t(`Menu.${title}`)}
                </h1>
            )}

            {headerDesc ? (
                ""
            ) : (
                <div className="flex flex-col md:flex-row gap-7 md:gap-10 items-center justify-center ">
                    <a href="tel:+13052005073" className="button-rounded">
                        {t("Button.Call us now")}
                    </a>
                    <a
                        href="https://calendly.com/glorytogodmiami/free-ppec-consultation-your-child-s-future"
                        target="_blank"
                        className="button-rounded"
                    >
                        {t("Button.Book a free tour")}
                    </a>
                </div>
            )}
        </div>
    );
};

export default TitlePart;
