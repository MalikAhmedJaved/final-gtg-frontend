import React from "react";
import childHero from "../../../../images/Illustrations/child_hero.svg";
import jesusIcon from "../../../../images/Illustrations/jesus.svg";
import { useTranslation } from "react-i18next";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";

const WhatWeDo = ({ data }) => {
    const { t } = useTranslation();
    const language = route().params.locale;

    return (
        <div className="relative pt-24 pb-5 sm:pt-14 sm:py-10 container mx-auto">
            <div className="md:max-w-[90%] xl:max-w-[85%] mx-auto flex flex-col-reverse sm:flex-row-reverse md:flex-row gap-7 sm:gap-10 justify-between px-5">
                <div className="relative flex flex-col gap-7 md:gap-9 lg:gap-12">
                    <div className="uppercase text-xs sm:text-sm md:text-md lg:text-lg font-bold italic">
                        <ReactMarkdown>{data.title}</ReactMarkdown>
                    </div>
                    <div className="relative flex flex-col gap-7 text-xs sm:text-base lg:text-lg max-w-[730px]">
                        <ReactMarkdown>{data.description}</ReactMarkdown>
                        <img
                            className="absolute hidden top-2 -left-10 lg:-left-12 xl:-left-16 md:block w-7"
                            src={jesusIcon}
                            alt="Jesus icon"
                        />
                    </div>
                </div>

                <div className="fit-element self-end sm:self-start">
                    <h2 className={"uppercase flex flex-col items-end sm:items-start md:items-end md:gap-1 font-[500] fit-element " + (language == "es" ? "text-2xl md:text-4xl xl:text-6xl" : "text-4xl md:text-6xl")}>
                        <span className="fit-element">{t("Title.What")}</span>
                        <p className={"fit-element flex items-end sm:items-start md:items-end gap-1 " + (language == "es" ? "flex-col" : "md:flex-col")}>
                            <span className="fit-element">{t("Title.We")}</span>
                            <span className="fit-element">{t("Title.Do")}</span>
                        </p>
                    </h2>
                </div>
            </div>

            <img
                className="absolute left-0 -top-16 sm:top-auto sm:bottom-10 md:hidden -z-20 max-w-[150px]"
                src={childHero}
                alt=""
            />
        </div>
    );
};

export default WhatWeDo;
