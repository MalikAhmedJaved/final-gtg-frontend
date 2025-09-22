import MainLayout from "@/Layouts/MainLayout";
import React from "react";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";

import playingChild from "../../images/Illustrations/playing_child.png";


const TermsAndConditions = (props) => {
    return (
        <MainLayout
            title="Terms and conditions"
            headerDesc="Glory To God PPEC Facility"
            uniqueTitle={true}
        >
            <div className="relative container mx-auto pb-20 mb-10 pt-14 md:mb-20 md:py-20 px-5">
                <div className="md:max-w-[85%] xl:max-w-[75%] mx-auto flex flex-col gap-12 md:gap-16">
                    <h2 className="font-bold md:text-lg">
                        {props.terms.title}
                    </h2>

                    <div id="conditions" className="md:text-justify text-sm sm:text-base md:text-lg">
                        <ReactMarkdown>
                            {props.terms.conditions}
                        </ReactMarkdown>
                    </div>
                </div>
            </div>

            <div className="relative container mx-auto min-h-[50px] pb-32">
                <img
                    className="absolute -z-10 w-[250px] sm:w-[300px] md:w-[350px] right-0 bottom-0"
                    src={playingChild}
                    alt=""
                />
            </div>
        </MainLayout>
    );
};

export default TermsAndConditions;
