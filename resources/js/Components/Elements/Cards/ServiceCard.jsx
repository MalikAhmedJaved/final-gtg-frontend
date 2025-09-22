import { usePage } from "@inertiajs/react";
import React from "react";

const ServiceCard = ({ title, description, link, image }) => {
    const { app } = usePage().props;

    return (
        <div className="py-7 md:py-12 xl:py-24 px-5 lg:pl-16 gap-10 xl:gap-24 flex items-center justify-between">
            <div className="flex flex-col items-center xl:flex-row gap-5 max-w-[400px] md:max-w-[820px] mx-auto">
                <h3 className="max-w-[300px] text-xl md:text-2xl capitalize fit-element md:w-full">{title}</h3>
                <a
                    className="md:hidden fit-element"
                    href={link}
                    target="_blank"
                >
                    <img
                        className="w-[300px] md:w-[400px]"
                        src={app.strapiBase + image}
                        alt={title + " image"}
                        loading="lazy"
                    />
                </a>
                <p className="text-xs sm:text-sm md:text-base text-justify">{description}</p>
            </div>
            <a
                className="hidden md:flex fit-element"
                href={link}
                target="_blank"
            >
                <img
                    className="max-w-[300px] md:max-w-[400px]"
                    src={app.strapiBase + image}
                    alt={title + " image"}
                    loading="lazy"
                />
            </a>
        </div>
    );
};

export default ServiceCard;
