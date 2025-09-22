import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider from "react-slick";

import { useTranslation } from "react-i18next";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PpecStaffCard from "./PpecStaffCard";

const AbaTeamCard = ({ title, members = [] }) => {
    const { t } = useTranslation();

    const NextArrow = ({ onClick }) => {
        return (
            <div
                className={
                    "absolute z-10 right-0 fit-element top-[50%] cursor-pointer " +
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
                    "absolute z-10 left-0 fit-element top-[50%] cursor-pointer " +
                    (onClick == null ? "hidden" : "")
                }
                onClick={onClick}
            >
                <FaChevronLeft className="fit-element text-lg md:text-xl" />
            </div>
        );
    };

    const settings = {
        dots: false,
        arrow: true,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        initialSlide: 0,
        centerMode: false,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,

        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 750,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    return (
        <div className="flex flex-col gap-8 md:gap-14">
            <div className="pb-3 md:pb-5 border-b border-black">
                <h4 className="text-xl md:text-2xl xl:text-3xl pl-5 md:pl-14 xl:pl-24">
                    {t(`Text.${title}`)}
                </h4>
            </div>
            <div className="relative px-5" id="aba-team">
                <Slider {...settings}>
                    {members.map((member) => (
                        <div className="service-container" key={member.id}>
                            <PpecStaffCard member={member.attributes} maxwidth="max-w-[272px]" />
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
};

export default AbaTeamCard;
