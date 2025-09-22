import React from "react";

const MissionValuesCard = ({ service }) => {
    return (
        <div className="group relative fit-element w-[250px] sm:w-[350px] h-[150px] sm:h-[250px] rounded-[40px] overflow-hidden">
            <img
                className="absolute object-cover"
                src={service.image}
                alt={service.title + " image"}
                fetchpriority="high"
            />
            <div className="hidden group-hover:flex absolute object-cover w-full h-full flex-col items-center justify-center z-10 bg-white/80 gap-1 sm:gap-3">
                <h3 className="text-sm sm:text-lg font-bold fit-element uppercase">
                    {service.title}
                </h3>
                <p className="text-xs sm:text-sm fit-element text-center px-5">
                    {service.description}
                </p>
            </div>
        </div>
    );
};

export default MissionValuesCard;
