import React from "react";
import DesktopMenu from "../Navigations/Desktop/DesktopMenu";
import TitlePart from "../Elements/TitlePart";
import DesktopLangSwitch from "../Elements/DesktopLangSwitch";


const PagesHeader = ({title, headerDesc, uniqueTitle}) => {
    return (
        <header className={"relative flex flex-col items-center justify-between min-h-[300px] " + (uniqueTitle ? "lg:min-h-[450px]" : "lg:min-h-[530px]")}>
            <div className="hidden md:flex items-center justify-center pt-14">
                <DesktopMenu />
            </div>
            <div className="">
                <TitlePart title={title} headerDesc={headerDesc} />
            </div>
            <div className="hidden md:block absolute left-0 xl:left-5 top-32 xl:top-5 px-5 fit-element">
                <DesktopLangSwitch />
            </div>
        </header>
    );
};

export default PagesHeader;
