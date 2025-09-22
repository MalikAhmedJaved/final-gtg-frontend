import { usePage } from "@inertiajs/react";
import React, { useState } from "react";

const Lang = ({ title, icon, route, className="" }) => {
    const { component } = usePage();
    const [isHover, setIsHover] = useState(false);

    const confClassName = className ? className : "w-[40px]" ;

    const handleMouseEnter = () => {
        setIsHover(true);
    };
    const handleMouseLeave = () => {
        setIsHover(false);
    };
    return (
        <a
            href={route}
            className={
                "hover:no-underline flex items-center gap-3 " +
                (component == "Home" ? "flex-row-reverse" : "flex-row")
            }
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <img
                className={component == "Home" ? "w-[30px]" : confClassName}
                src={icon}
                alt={title + " Icon"}
            />
            <span
                className={
                    "fit-element hover:no-underline " +
                    (component == "Home" ? "text-white font-semibold" : "text-black") +
                    (isHover ? " block" : " hidden")
                }
            >
                {title}
            </span>
        </a>
    );
};

export default Lang;
