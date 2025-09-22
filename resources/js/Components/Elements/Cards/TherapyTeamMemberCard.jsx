import { usePage } from "@inertiajs/react";
import React, { useState } from "react";
import logo from "../../../../images/logo.png";

const TherapyTeamMemberCard = ({ member }) => {
    const { app } = usePage().props;

    const [isHover, setIsHover] = useState(false);

    const handleMouseEnter = () => {
        setIsHover(true);
    };
    const handleMouseLeave = () => {
        setIsHover(false);
    };
    return (
        <div
            className="max-w-[250px] min-h-[300px] sm:max-w-[320px] sm:min-h-[450] flex flex-col gap-5"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="flex flex-col pb-2 border-b border-black">
                <span>{member.name}</span>
                <span className="font-bold">{member.role}</span>
            </div>
            <div className="relative max-w-[320px] min-h-[300px] md:min-h-[375px] rounded-[40px] h-full flex items-center justify-center">
                {member.image.data ? (
                    <img
                        className="relative -z-10 object-cover fit-element"
                        src={app.strapiBase + member.image.data?.attributes.url}
                        alt={member.name + " PPEC GTG " + member.role}
                        loading="lazy"
                    />
                ) : (
                    <img
                        className="relative -z-10 object-cover fit-element"
                        src={logo}
                        alt={member.name + " PPEC GTG " + member.role}
                        loading="lazy"
                    />
                )}

                <div
                    className={
                        "absolute object-cover w-full h-full flex-col items-center justify-center z-10 bg-white/80 gap-1 sm:gap-3 text-xs px-5 text-center " +
                        (isHover ? "flex" : "hidden")
                    }
                >
                    {member.presentation}
                </div>
            </div>
        </div>
    );
};

export default TherapyTeamMemberCard;
