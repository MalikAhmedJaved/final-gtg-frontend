import { usePage } from "@inertiajs/react";
import React from "react";

const GalleryPicCard = (props) => {
    const { app } = usePage().props;
    return (
        <div className="relative fit-element h-[300px] sm:h-[400px] w-[230px] sm:w-[300px] md:w-[350px] flex flex-col items-center justify-center gap-5">
            <div className="relative rounded-tl-[40px] rounded-br-[40px] overflow-hidden w-full h-full">
                <img
                    className="absolute -z-10 w-auto min-w-full h-full object-cover rounded-tl-[40px] rounded-br-[40px]"
                    src={app.strapiBase + props.picture?.url}
                    alt="Gallery Picture"
                ></img>

                <div className="z-0 absolute object-cover h-full w-full"></div>
            </div>
        </div>
    );
};

export default GalleryPicCard;
