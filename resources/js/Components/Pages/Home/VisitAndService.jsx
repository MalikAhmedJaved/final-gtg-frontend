import { Link } from "@inertiajs/react";
import React from "react";
import virtualTourVideo from "../../../../images/videos/GTG-PPEC-Location.mp4";
import virtualTourVideoPoster from "../../../../images/Tour_Video_Poster.png";
import HomeServiceCard from "@/Components/Elements/Cards/HomeServiceCard";
import physicalTherapyPoster from "../../../../images/physical_therapy_video_poster.png";
import occupationalTherapyPoster from "../../../../images/occupational_therapy_video_poster.png";
import physicalTherapyVideo from "../../../../images/videos/physical_therapy_video.mp4";
import occupationalTherapyVideo from "../../../../images/videos/occupational_therapy_video.mp4";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";
import { useTranslation } from "react-i18next";
import ButtonBG from "../../../../images/Illustrations/3d_button.png";

const VisitAndService = ({ data }) => {
    const { t } = useTranslation();
    const language = route().params.locale;

    return (
        <div className="container mx-auto py-20 overflow-hidden">
            <div className="md:max-w-[90%] xl:max-w-[90%] mx-auto flex flex-col-reverse md:flex-col gap-20 md:gap-32 lg:gap-48 xl:gap-56 px-5">
                <div className="flex flex-col md:flex-row-reverse gap-14 items-center">
                    <div className="hidden lg:flex flex-col items-end md:gap-14 fit-element">
                        <div className="flex flex-col items-end gap-3 fit-element md:text-5xl uppercase">
                            <div className="flex flex-col items-end gap-3 fit-element">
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
                        <div className="fit-element flex flex-col gap-6 items-center justify-center">
                            <a
                                href="https://calendly.com/glorytogodmiami/free-ppec-consultation-your-child-s-future"
                                target="_blank"
                                className="fit-element button-rounded"
                            >
                                {t("Button.Book a free tour")}
                            </a>

                            <a
                                href="https://my.matterport.com/show/?m=dCdMf1DKsWm"
                                target="_blank"
                                className="w-full text-center button-rounded py-3 text-white font-bold border-none bg-cover bg-no-repeat"
                                style={{
                                    backgroundImage: "url(" + ButtonBG + ")",
                                }}
                            >
                                {t("Button.3D virtual tour")}
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-10 md:gap-14">
                        <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 text-2xl sm:text-3xl uppercase lg:hidden">
                            <h2 className="fit-element">
                                {t("Title.Plan Your Visit")}
                            </h2>
                            <p className="font-bold fit-element">
                                {t("Title.Today")}
                            </p>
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
                                src={virtualTourVideo}
                                poster={virtualTourVideoPoster}
                            ></video>

                            <div className="z-0 absolute object-cover h-full w-full"></div>
                        </div>

                        <div className="fit-element flex flex-wrap-reverse gap-5 items-center justify-center lg:hidden">
                            <a
                                href="https://calendly.com/glorytogodmiami/free-ppec-consultation-your-child-s-future"
                                target="_blank"
                                className="w-64 text-center button-rounded"
                            >
                                {t("Button.Book a free tour")}
                            </a>
                            <a
                                href="https://my.matterport.com/show/?m=dCdMf1DKsWm"
                                target="_blank"
                                className="w-64 text-center button-rounded py-3 text-white font-bold border-none bg-cover bg-no-repeat"
                                style={{
                                    backgroundImage: "url(" + ButtonBG + ")",
                                }}
                            >
                                {t("Button.3D virtual tour")}
                            </a>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col xl:flex-row justify-between items-center gap-12">
                    <div className="flex flex-col items-center xl:items-start gap-10 md:min-w-[500px]">
                        <h2
                            className={
                                "flex xl:flex-col items-center xl:items-start gap-2 md:gap-3 uppercase fit-element " +
                                (language == "es"
                                    ? "text-3xl md:text-5xl xl:text-6xl"
                                    : "text-3xl md:text-6xl xl:text-7xl")
                            }
                        >
                            <span className="fit-element">
                                {t("Title.Our")}
                            </span>
                            <span className="fit-element">
                                {t("Title.Services")}
                            </span>
                        </h2>
                        <div className="max-w-[600px] md:flex flex-col gap-4 text-lg xl:text-xl text-center xl:text-left hidden">
                            <ReactMarkdown>{data}</ReactMarkdown>
                        </div>
                        <div className="hidden xl:flex items-center justify-center max-w-[550px] xl:max-w-[600px] pt-5">
                            <Link
                                href={route("services")}
                                className="button-rounded"
                            >
                                {t("Button.View all")}
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center justify-center xl:justify-end gap-5 sm:gap-10 px-5 sm:px-0">
                        <div className="fit-element">
                            <HomeServiceCard
                                id="physicalTherapyVideo"
                                picture={physicalTherapyPoster}
                                video={physicalTherapyVideo}
                                title={t("Title.Physical Therapy")}
                            />
                        </div>
                        <div className="fit-element">
                            <HomeServiceCard
                                id="occupationalTherapyVideo"
                                picture={occupationalTherapyPoster}
                                video={occupationalTherapyVideo}
                                title={t("Title.Occupational therapy")}
                            />
                        </div>
                    </div>

                    <div className="flex xl:hidden items-center justify-center">
                        <Link
                            href={route("services")}
                            className="button-rounded"
                        >
                            {t("Button.View all")}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisitAndService;
