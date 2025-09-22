import MissionValuesCard from "@/Components/Elements/Cards/MissionValuesCard";
import React from "react";
import Slider from "react-slick";

import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useTranslation } from "react-i18next";
import { usePage } from "@inertiajs/react";

import flowerTop from "../../../../images/Illustrations/values_top.png";
import flowerBottom from "../../../../images/Illustrations/values_bottom.png";

const MissionVisionValues = ({ data }) => {
    const { t } = useTranslation();
    const { app } = usePage().props;

    const ElementCard = ({element}) => {
        return (
            <div className="service-container">
                <MissionValuesCard
                    service={{
                        image:
                            app.strapiBase + element.image.data.attributes.url,
                        title: element.title,
                        description: element.description,
                    }}
                />
            </div>
        );
    };

    const NextArrow = ({ onClick }) => {
        return (
            <div
                className={
                    "absolute z-10 right-[4%] sm:right-[8%] md:right-[10%] fit-element top-[50%] cursor-pointer " +
                    (onClick == null ? "hidden" : "")
                }
                onClick={onClick}
            >
                <FaChevronRight className="fit-element text-lg md:text-xl" />
            </div>
        );
    };

    const PrevArrow = ({ onClick }) => {
        return (
            <div
                className={
                    "absolute z-10 left-[4%] sm:left-[8%] md:left-[10%] fit-element top-[50%] cursor-pointer " +
                    (onClick == null ? "hidden" : "")
                }
                onClick={onClick}
            >
                <FaChevronLeft className="fit-element text-lg md:text-xl" />
            </div>
        );
    };

    const settings = {
        dots: true,
        arrow: true,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: false,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
    };
    return (
        <div className="container mx-auto md:px-5 pt-32 md:pb-20 xl:pb-32 overflow-hidden">
            <div className="relative max-w-min fit-element flex flex-col mx-auto xl:border border-black xl:rounded-[40px] xl:divide-y divide-black bg-white">
                <div className="uppercase text-2xl md:text-4xl text-center py-7 whitespace-nowrap">
                    {t("Title.You +")}{" "}
                    <span className="font-semibold">
                        {t("Title.Glory To God")}
                    </span>
                </div>
                <div className="home-services">
                    {data.map((element, index) => (
                        <ElementCard element={element} key={index} />
                    ))}
                </div>
                <div className="mobile-home-services">
                    <Slider {...settings}>
                        {data.map((element, index) => (
                            <ElementCard element={element} key={index} />
                        ))}
                    </Slider>
                </div>

                <img className="hidden xl:block absolute w-48 -left-20 -top-28 -z-10 border-none" src={flowerTop} alt="" />
                <img className="hidden xl:block absolute w-64 -right-36 -bottom-28 -z-10 border-none" src={flowerBottom} alt="" />
            </div>
        </div>
    );
};

export default MissionVisionValues;
