import React from "react";
import { MobileMenu } from "../Navigations/Mobile/MobileMenu";
import { usePage } from "@inertiajs/react";
import PagesHeader from "./PagesHeader";
import Logo from "../Elements/Logo";
import Lang from "../Elements/Lang";

import enIcon from "../../../images/lang/en.svg";
import esIcon from "../../../images/lang/es.svg";
import htIcon from "../../../images/lang/ht.svg";

const Header = ({ title, headerDesc, uniqueTitle, illustration }) => {
    const { component } = usePage();
    return (
        <div className="relative container mx-auto">
            <div className="mobileMenuContainer">
                <Logo className="max-w-[70px]" />
            </div>
            <MobileMenu />

            {component !== "Home" ? (
                <>
                    <PagesHeader
                        title={title}
                        headerDesc={headerDesc}
                        uniqueTitle={uniqueTitle}
                    />
                </>
            ) : (
                ""
            )}

            {illustration ? (
                <img
                    className={"absolute -z-10 " + illustration.className}
                    src={illustration.schema}
                    alt=""
                />
            ) : (
                ""
            )}
        </div>
    );
};

export default Header;
