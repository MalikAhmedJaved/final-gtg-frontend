import FaqAccordion from "@/Components/Elements/FaqAccordion";
import React from "react";
import flower from "../../../../images/Illustrations/flower_right.png";
import child from "../../../../images/Illustrations/child.png";

const Faq = ({data}) => {

    return (
        <div className="relative container mx-auto pt-10 pb-20 md:pb-32 mb-24 sm:pt-14 sm:py-10 lg:py-32 overflow-hidden">
            <div className="md:max-w-[90%] xl:max-w-[85%] mx-auto flex justify-between">
                <div className="max-w-[85%] md:max-w-[70%] flex flex-col gap-7 md:gap-10 xl:gap-16 px-5 ">
                    {
                        data.map((line, index) =>
                            <FaqAccordion
                            key={index}
                                question={line.question}
                                answer={line.answer}
                            />
                        )
                    }
                </div>
                <div className="relative flex-1 flex justify-center">
                    <h2 className="absolute top-14 -rotate-90 md:rotate-0 uppercase text-4xl md:text-6xl fit-element">
                        FAQ'S
                    </h2>
                </div>
            </div>

            <img
                className="absolute -z-10 hidden md:block fit-element -right-16 top-0"
                src={flower}
                alt=""
            />
            <img
                className="absolute -z-10 max-w-[300px] md:max-w-[600px] -right-32 lg:-right-10 bottom-0 md:-bottom-10"
                src={child}
                alt=""
            />
        </div>
    );
};

export default Faq;
