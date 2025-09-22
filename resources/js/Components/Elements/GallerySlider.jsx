import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import GalleryPicCard from "./Cards/GalleryPicCard";

const GallerySlider = ({ pictures }) => {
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
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        initialSlide: 0,
        centerMode: false,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        autoplay: true,

        responsive: [
            {
                breakpoint: 1600,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                },
            },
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
        <div>
            <Slider {...settings}>
                {pictures.map((picture) => (
                    <div className="service-container" key={picture.id}>
                        <GalleryPicCard picture={picture.attributes} />
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default GallerySlider;
