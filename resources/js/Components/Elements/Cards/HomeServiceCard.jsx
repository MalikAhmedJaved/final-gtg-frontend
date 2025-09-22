import React from "react";

const HomeServiceCard = ({ id, picture, video, title }) => {
    return (
        <div className="relative fit-element h-[250px] sm:h-[350px] md:h-[480px] w-[150px] sm:w-[230px] md:w-[300px] flex flex-col items-center justify-center gap-5">
            <div className="relative rounded-tl-[40px] rounded-br-[40px] overflow-hidden w-full h-full">
                <video
                    id={id}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controlsList="nofullscreen nodownload noremoteplayback noplaybackrate"
                    className="absolute -z-10 w-auto min-w-full h-full object-cover rounded-tl-[40px] rounded-br-[40px]"
                    type="video/mp4"
                    src={video}
                    poster={picture}
                ></video>

                <div className="z-0 absolute object-cover h-full w-full"></div>
            </div>
            <span className="fit-element text-center text-sm sm:text-xl whitespace-nowrap">
                {title}
            </span>
        </div>
    );
};

export default HomeServiceCard;
