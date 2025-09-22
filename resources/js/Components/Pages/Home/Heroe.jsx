import React, { useEffect, useState } from "react";
import HeroeVideo from "../../../../images/videos/Who-We-Are.mp4";
import HeroeVideoPoster from "../../../../images/Home_Main_Video_Poster.png";
import Courbe from "../../../../images/Illustrations/courbe.png";
import { Link } from "@inertiajs/react";
import { FaCircle } from "react-icons/fa";
import { HiSpeakerXMark, HiSpeakerWave } from "react-icons/hi2";
import LangSwitch from "@/Components/Elements/LangSwitch";
import { useTranslation } from "react-i18next";

const Heroe = () => {
    const { t } = useTranslation();

    const [isHover, setIsHover] = useState(false);
    const [muted, SetMuted] = useState(true);

    const [mousePos, setMousePos] = useState({});
    const [w, setW] = useState(0);
    const [h, setH] = useState(0);

    useEffect(() => {
        const handleMouseMove = (event) => {
            setMousePos({ x: event.clientX, y: event.clientY });
            let element = document.getElementById("playHeroeVideo");
            if (element) {
                setW(element.offsetWidth);
                setH(element.offsetHeight);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    function updateSound() {
        let mainVideo = document.getElementById("mainVideo");
        if (mainVideo) {
            mainVideo.muted = !muted;
            SetMuted(!muted);
        }
    }
    function activeSound() {
        let mainVideo = document.getElementById("mainVideo");
        if (mainVideo) {
            mainVideo.muted = false;
            SetMuted(false);
        }
    }

    const handleMouseEnter = () => {
        setIsHover(true);
    };
    const handleMouseLeave = () => {
        setIsHover(false);
    };

    return (
        <header
            className="relative h-[600px] md:h-screen w-full container mx-auto mb-5 overflow-hidden"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <nav className="home-desktop-menu">
                <Link href={route("home")} className="fit-element">
                    {t("Menu.Home")}
                </Link>
                <Link href={route("services")} className="fit-element">
                    {t("Menu.Our Services")}
                </Link>
                <Link href={route("ppec-staff")} className="fit-element">
                    {t("Menu.PPEC Staff")}
                </Link>
                <Link href={route("nursing-team")} className="fit-element">
                    {t("Menu.Nursing Team")}
                </Link>
                <Link href={route("therapy-team")} className="fit-element">
                    {t("Menu.Therapy Team")}
                </Link>
                <Link href={route("aba-team")} className="fit-element">
                    {t("Menu.Aba Team")}
                </Link>
                <Link href={route("tutorials")} className="fit-element">
                    {t("Menu.Tutorials")}
                </Link>
                <Link href={route("contact")} className="fit-element">
                    {t("Menu.Contact Us")}
                </Link>
                <Link href={route("fort-lauderdale")} className="fit-element">
                    {t("Menu.Fort Lauderdale")}
                </Link>
                <Link href={route("location")} className="fit-element">
                    {t("Menu.Location")}
                </Link>
                <span className="fit-element absolute -left-2">
                    <FaCircle className="fit-element" />
                </span>
            </nav>

            <div className="absolute bottom-14 flex flex-wrap flex-row px-5 items-center justify-center gap-7 sm:gap-10 md:hidden z-10">
                <a
                    href="https://calendly.com/glorytogodmiami/free-ppec-consultation-your-child-s-future"
                    target="_blank"
                    className="fit-element white-button-rounded"
                >
                    {t("Button.Book a free tour")}
                </a>
                <a href="tel:+13052005073" className="white-button-rounded">
                    {t("Button.Call us now")}
                </a>
            </div>

            <video
                id="mainVideo"
                autoPlay
                loop
                muted
                playsInline
                controlsList="nofullscreen nodownload noremoteplayback noplaybackrate"
                className="absolute -z-10 w-auto min-w-full h-full object-cover"
                src={HeroeVideo}
                poster={HeroeVideoPoster}
            ></video>

            <div>
                <img
                    className="w-full hidden md:block absolute z-0 -bottom-1"
                    src={Courbe}
                    alt=""
                />
            </div>

            <div
                className="z-0 absolute object-cover h-full w-full"
                onClick={() => activeSound()}
            ></div>

            <div className="block absolute right-0 xl:right-5 top-[18%] md:top-32 xl:top-5 px-5 fit-element">
                <LangSwitch />
            </div>

            <button
                onClick={() => updateSound()}
                className="absolute z-10 bottom-[40%] md:bottom-[50%] right-5 xl:right-10 fit-element"
            >
                {muted ? (
                    <HiSpeakerXMark className="fit-element text-3xl text-white" />
                ) : (
                    <HiSpeakerWave className="fit-element text-3xl text-white" />
                )}
            </button>

            {muted ? (
                <>
                    <div
                        id="playHeroeVideo"
                        className={
                            "absolute -z-10 gap-3 items-center fit-element text-xs p-3 text-white bg-black/20 rounded-[40px] " +
                            (isHover
                                ? "hidden md:flex flex-nowrap whitespace-nowrap"
                                : "hidden")
                        }
                        style={{
                            top: `${mousePos.y + h}px`,
                            left: `${mousePos.x - w * 1.2}px`,
                        }}
                    >
                        <HiSpeakerWave className="fit-element text-lg" />
                        <span>Click anywhere to enable sound</span>
                    </div>

                    <div
                        className={
                            "absolute -z-10 top-[30%] right-[15%] md:hidden gap-2 fit-element text-xs p-3 text-white bg-black/20 rounded-[40px] flex items-center whitespace-nowrap "
                        }
                    >
                        <HiSpeakerWave className="fit-element text-lg" />
                        <span>Click anywhere to enable sound</span>
                    </div>
                </>
            ) : (
                ""
            )}
        </header>
    );
};

export default Heroe;
