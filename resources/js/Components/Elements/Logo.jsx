import { Link } from "@inertiajs/react";
import React from "react";
import logo from "../../../images/logo.png";

const Logo = ({ className = "" }) => {
    return (
        <Link href="/" className="fit-element">
            <img
                className={
                    "relative -z-10 fit-element " +
                    (className ? className : "max-w-[80px] sm:max-w-[100px]")
                }
                src={logo}
                alt=""
            />
        </Link>
    );
};

export default Logo;
