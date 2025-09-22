import React from "react";
import MainLayout from "@/Layouts/MainLayout";
import { usePage } from "@inertiajs/react";
import { useTranslation } from "react-i18next";

import childHero from "../../images/Illustrations/child_hero.svg";
import ButtonBG from "../../images/Illustrations/3d_button.png";
import GallerySlider from "@/Components/Elements/GallerySlider";

const FortLauderdale = (props) => {
    const data = props.data;
    const { t } = useTranslation();
    const { app } = usePage().props;
    const language = route().params.locale;

    return (
        <MainLayout
            title="Fort Lauderdale"
            headerDesc={
                <span>
                    GLORY TO GOD PPEC <strong>NEW</strong> FACILITY
                </span>
            }
            uniqueTitle={true}
            description="Our new location in Fort Lauderdale is now open. We are excited to serve you and your child."
        >
            <div className="container mx-auto relative px-5">
                <div className="flex flex-col md:flex-row items-center justify-between gap-10 xl:gap-40 section-container">
                    <div className="flex justify-end items-center md:justify-center max-w-lg">
                        <span className="fit-element text-5xl md:text-6xl max-w-60 text-end">
                            {data.whats_new.title}
                        </span>
                    </div>
                    <div className="text-justify max-w-lg text-sm md:text-base">
                        {data.whats_new.description}
                    </div>
                </div>

                <div className="relative md:py-14 overflow-hidden my-5 md:my-14 section-container">
                    <img
                        className="absolute right-10 lg:right-[5%] xl:right-[13%] bottom-0 hidden md:block -z-20 max-w-[250px] xl:max-w-[350px]"
                        src={childHero}
                        alt="Hero Child Illustration"
                    />
                    <div className="flex flex-col-reverse sm:flex-row-reverse md:flex-row gap-7 sm:gap-10 justify-between px-5 py-12">
                        <div className="flex flex-col items-end gap-7 sm:gap-12 max-w-[700px]">
                            <div className="flex flex-col gap-7 text-sm md:text-base text-justify">
                                {data.expectations_section.expectations.map(
                                    (element) => (
                                        <div
                                            className="flex flex-col gap-5 max-w-[600px]"
                                            key={element.id}
                                        >
                                            <span className="font-bold">
                                                {element.title}
                                            </span>
                                            <div>{element.description}</div>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        <div className="fit-element">
                            <h2
                                className={
                                    "md:mr-5 lg:mr-0 uppercase flex flex-col sm:items-end md:gap-3 font-[500] fit-element " +
                                    (language == "es"
                                        ? "text-5xl md:text-6xl"
                                        : "text-5xl md:text-6xl")
                                }
                            >
                                <span className="fit-element whitespace-nowrap">
                                    {t("Title.What To")}
                                </span>
                                <span className="fit-element">
                                    {t("Title.Expect")}
                                </span>
                            </h2>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-around items-center gap-10 md:gap-14 md:py-14 my-14 section-container">
                    <div className="fit-element flex flex-wrap-reverse gap-5 items-center justify-center">
                        <h3 className="text-5xl md:text-6xl max-w-xs font-medium">
                            {data.new_location.title}
                        </h3>
                    </div>
                    <div className="relative min-h-[250px] max-w-[600px] sm:min-h-[350px] md:max-w-[650px] xl:max-w-[800px] md:min-h-[400px] xl:min-h-[450px] rounded-[40px] overflow-hidden mx-auto lg:mx-0">
                        <video
                            id="virtualTourVideo"
                            autoPlay
                            loop
                            muted
                            playsInline
                            controlsList="nofullscreen nodownload noremoteplayback noplaybackrate"
                            className="absolute -z-10 w-auto min-w-full h-full object-cover rounded-[40px]"
                            src={
                                app.strapiBase +
                                data.new_location.video_presentation.data
                                    ?.attributes.url
                            }
                            poster={""}
                        ></video>

                        <div className="z-0 absolute object-cover h-full w-full"></div>
                    </div>
                </div>

                <div className="py-14 my-14">
                    <GallerySlider pictures={data.new_location?.pics.data} />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-around my-14 md:py-14 gap-10 mb-24">
                    <div className="flex flex-col items-start gap-3 fit-element text-3xl md:text-5xl uppercase">
                        <div className="flex flex-col items-start gap-3 fit-element">
                            <span className="fit-element whitespace-nowrap">
                                {t("Title.Plan your")}
                            </span>
                            <span className="fit-element whitespace-nowrap">
                                {t("Title.Visit to")}
                            </span>
                        </div>
                        <div className="fit-element font-[500] whitespace-nowrap">
                            {t("Title.Our Facility")}
                        </div>
                    </div>

                    <a
                        href={data.visit_link}
                        target="_blank"
                        className="text-center button-rounded sm:py-5 text-xs sm:text-sm text-white font-bold border-none bg-cover bg-no-repeat"
                        style={{
                            backgroundImage: "url(" + ButtonBG + ")",
                        }}
                    >
                        {t("Button.Book a free tour")}
                    </a>
                </div>
            </div>
        </MainLayout>
    );
};

export default FortLauderdale;
