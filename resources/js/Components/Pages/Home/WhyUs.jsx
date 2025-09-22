import React from "react";
import butterflyRight from "../../../../images/Illustrations/butterfly-right.png";
import butterflyLeft from "../../../../images/Illustrations/butterfly-left.png";
import childHero from "../../../../images/Illustrations/child_hero.svg";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";
import { usePage } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

const WhyUs = ({ data }) => {
    const { t } = useTranslation();
    const {app} = usePage().props;
    const language = route().params.locale;
    return (
        <div className="relative py-12 md:py-7 container mx-auto overflow-hidden">
            <div className="md:max-w-[90%] xl:max-w-[85%] mx-auto flex flex-col sm:flex-row-reverse md:flex-row gap-7 sm:gap-10 justify-between px-5">
                <div className="fit-element">
                    <h2 className={"md:mr-5 lg:mr-0 uppercase flex flex-col sm:items-end md:items-start md:gap-3 font-[500] fit-element " + (language == "es" ? "text-2xl md:text-3xl xl:text-6xl" : "text-4xl md:text-7xl")}>
                        <span className="fit-element">{t("Title.Why")}</span>
                        <span className="fit-element">{t("Title.us?")}</span>
                    </h2>
                </div>
                <div className="flex flex-col items-end gap-7 sm:gap-12 max-w-[700px]">
                    <div className="uppercase text-xs sm:text-sm md:text-md lg:text-lg">
                        <ReactMarkdown>{data.first_description}</ReactMarkdown>
                    </div>
                    <div className="flex flex-col gap-7 lg:gap-12 text-xs sm:text-sm lg:text-base text-justify">
                        {
                            data.WhyUsList.map((element) => 
                                <div className="flex gap-5 md:gap-7 justify-between" key={element.id}>
                                    <div className="fit-element">
                                        <img
                                            className="relative -z-10 min-w-[30px] sm:min-w-[40px] fit-element"
                                            src={app.strapiBase + element.icon.data.attributes.url}
                                            alt=""
                                            fetchpriority="high"
                                        />
                                    </div>
                                    <p className="fit-element max-w-[600px]">
                                        <span className="font-bold">
                                            {element.title}:
                                        </span>{" "}
                                        {element.description}
                                    </p>
                                </div>
                            )
                        }
                    </div>
                    <div className="uppercase text-sm md:text-md lg:text-lg hidden md:block">
                        <ReactMarkdown>{data.last_description}</ReactMarkdown>
                    </div>
                </div>
            </div>

            <img
                className="absolute top-10 sm:top-[30%] md:hidden -z-10 right-0 max-w-[100px]"
                src={butterflyRight}
                alt=""
            />
            <img
                className="absolute -left-20 top-[30%] lg:top-[40%] hidden md:block -z-10 max-w-[250px]"
                src={butterflyLeft}
                alt=""
            />
            <img
                className="absolute left-10 lg:left-[5%] xl:left-[8%] -bottom-10 hidden md:block -z-20 max-w-[250px] xl:max-w-[350px]"
                src={childHero}
                alt=""
            />
        </div>
    );
};

export default WhyUs;
