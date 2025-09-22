import React from "react";
import childHero from "../../../images/Illustrations/child_hero.svg";
import Logo from "../../../images/logo.png";

const ThanksComponent = () => {
    return (
        <div className="bg-white p-14 rounded-[30px] fit-element border border-black flex flex-col md:flex-row items-center justify-around">
            <div className="flex flex-col gap-6 max-w-xs">
                <h2 className="text-3xl md:text-5xl uppercase fit-element text-center">
                    Thank you
                </h2>
                <span className="uppercase text-center text-xs">
                    One of our members will be in touch with you soon
                </span>

                <img
                    src={Logo}
                    className="max-w-[70px] self-center"
                    alt="Glory to god logo"
                />
            </div>
            <div className="fit-element">
                <img
                    className="max-w-[200px]"
                    src={childHero}
                    alt="Child Hero Illustration"
                />
            </div>
        </div>
    );
};

export default ThanksComponent;
