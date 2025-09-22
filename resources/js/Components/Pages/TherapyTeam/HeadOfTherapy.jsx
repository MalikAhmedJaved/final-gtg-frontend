import React from "react";
import { usePage } from "@inertiajs/react";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";

const HeadOfTherapy = ({member}) => {
    const { app } = usePage().props;

    return (
        <div className="md:max-w-[95%] xl:max-w-[80%] mx-auto flex items-center justify-between gap-16 md:gap-10 xl:gap-28 px-5">
            <div className="flex flex-col gap-10">
                <div className="pb-3 border-b border-black flex flex-col max-w-[300px] md:text-lg">
                    <span>{member.name}</span>
                    <span className="font-bold">{member.role}</span>
                </div>
                <div className="md:hidden flex items-center justify-center">
                    <div className="max-w-[500px] rounded-[40px]">
                        <img
                            className="object-cover md:h-[550px] rounded-[40px]"
                            src={app.strapiBase + member.image.data?.attributes.url}
                            alt={member.name + " PPEC GTG " + member.role}
                        />
                    </div>
                </div>
                <div id="head-of-therapy" className="flex flex-col gap-4 text-sm sm:text-base text-justify">
                    <ReactMarkdown>{member.presentation}</ReactMarkdown>
                </div>
            </div>
            <div className="hidden md:flex items-center justify-center">
                <div className="max-w-[500px] rounded-[40px]">
                    <img
                        className="relative -z-10 object-cover md:h-[550px] rounded-[40px]"
                        src={app.strapiBase + member.image.data?.attributes.url}
                        alt={member.name + " PPEC GTG " + member.role}
                    />
                </div>
            </div>
        </div>
    );
};

export default HeadOfTherapy;
