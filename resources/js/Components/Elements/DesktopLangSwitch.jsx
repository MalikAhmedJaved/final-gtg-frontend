import React from "react";

import jesusIcon from "../../../images/Illustrations/jesus.svg";
import LangSwitch from "./LangSwitch";

const DesktopLangSwitch = () => {
    return (
        <div className="relative flex gap-1">
            <div className="relative flex flex-col gap-10 items-center justify-center">
                <div className="w-[1px] h-[250px] xl:h-[300px] border-r-2 border-black/30"></div>
                <img className="max-w-[40px]" src={jesusIcon} alt="" />
            </div>
            <LangSwitch />
        </div>
    );
};

export default DesktopLangSwitch;
