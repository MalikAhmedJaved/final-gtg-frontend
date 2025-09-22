import { usePage } from "@inertiajs/react";
import React from "react";
import { useTranslation } from "react-i18next";

const TutorialCard = ({ tutorial }) => {
    const { app } = usePage().props;
    const { t } = useTranslation();

    return (
        <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-10 md:gap-14 py-14 lg:py-0">
            <div className="flex flex-col gap-7 items-center lg:py-24 xl:py-16 lg:border-r border-black">
                <h3 className="font-bold text-xl fit-element max-w-[300px] text-center">
                    {tutorial.video_title}
                </h3>
                <div className="max-w-[400px] h-[230px] bg-gray-200 rounded-[40px] overflow-hidden">
                    {tutorial.poster.data ? (
                        <a href={tutorial.link} target="_blank">
                            <img
                                src={
                                    app.strapiBase +
                                    tutorial.poster.data?.attributes.url
                                }
                                alt=""
                            />
                        </a>
                    ) : (
                        <iframe
                            className="object-cover h-full w-full rounded-[40px]"
                            src={tutorial.link}
                        ></iframe>
                    )}
                </div>
            </div>

            <div className="flex flex-col items-center lg:items-start gap-7 fit-element lg:w-full">
                <h3 className="font-bold text-xl">{tutorial.title}</h3>
                <p className="max-w-[540px] text-justify">
                    {tutorial.description}
                </p>

                <div className="flex fit-element">
                    <a
                        href={tutorial.link}
                        className="youtube-link-button"
                        target="_blank"
                    >
                        <span className="fit-element">
                            {t("Button.Watch this tutorial")}
                        </span>
                        <svg viewBox="0 0 68 48" className="w-8">
                            <path
                                d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z"
                                fill="#f00"
                            ></path>
                            <path d="M 45,24 27,14 27,34" fill="#fff"></path>
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default TutorialCard;
