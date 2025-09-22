import { usePage } from "@inertiajs/react";
import React from "react";
import logo from "../../../../images/logo.png";

const PpecStaffCard = ({
    member,
    maxwidth = "max-w-[300px] lg:max-w-[320px]",
}) => {
    const { app } = usePage().props;

    return (
        <div className={`${maxwidth} min-h-[450] flex flex-col gap-5`}>
            <div className="flex flex-col pb-2 border-b border-black">
                <span>{member.name}</span>
                <span className="font-bold">{member.role}</span>
            </div>
            <div
                className={`relative ${maxwidth} max-h-[375px] rounded-[40px] h-full flex items-center justify-center`}
            >
                {member.image.data ? (
                    <img
                        className="relative -z-10 object-cover fit-element h-[375px]"
                        src={app.strapiBase + member.image.data?.attributes.url}
                        alt={member.name + " PPEC Staff member"}
                        loading="lazy"
                    />
                ) : (
                    <img
                        className="relative -z-10 object-cover fit-element"
                        src={logo}
                        alt={member.name + " PPEC Staff member"}
                        loading="lazy"
                    />
                )}
            </div>
        </div>
    );
};

export default PpecStaffCard;
