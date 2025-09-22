import AbaTeamCard from "@/Components/Elements/Cards/AbaTeamCard";
import MainLayout from "@/Layouts/MainLayout";
import React from "react";
import { useTranslation } from "react-i18next";
import flowerLeft from "../../images/Illustrations/ml_flower_left.png";
import flowerRight from "../../images/Illustrations/ml_flower_right.png";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";
import { usePage } from "@inertiajs/react";

const AbaTeam = (props) => {
    const { t } = useTranslation();
    const { app } = usePage().props;
    const aba_team_members = props.aba_team.sort((a, b) => {
        return a.id - b.id;
    });

    return (
        <MainLayout title="Aba Team" description={"Glory to God ABA Team"}>
            <div className="relative container mx-auto pb-20 mb-10 pt-14 md:mb-20 flex flex-col gap-20 md:gap-32">
                <div className="relative">
                    <img
                        className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[130px] right-0 -bottom-48"
                        src={flowerRight}
                        alt=""
                    />
                    <img
                        className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[130px] left-0 -bottom-42"
                        src={flowerLeft}
                        alt=""
                    />
                    <div
                        id="aba"
                        className="max-w-[90%] md:max-w-[80%] lg:max-w-[75%] mx-auto flex flex-col"
                    >
                        <img
                            className="w-full"
                            src={
                                app.strapiBase +
                                props.presentation.team_pic.data?.attributes.url
                            }
                            alt="ABA Team Pic"
                        />
                    </div>
                </div>

                <div className="relative flex flex-col gap-16 md:gap-24 xl:gap-32">
                    <AbaTeamCard
                        title={"Aba Team"}
                        members={aba_team_members}
                    />
                </div>

                <div
                    id="aba"
                    className="max-w-[90%] md:max-w-[80%] lg:max-w-[75%] mx-auto flex flex-col gap-7 text-sm sm:text-base text-justify pb-16 md:pb-32"
                >
                    <ReactMarkdown>
                        {props.presentation.presentation}
                    </ReactMarkdown>
                </div>

                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[130px] left-0 bottom-0"
                    src={flowerLeft}
                    alt=""
                />
            </div>
        </MainLayout>
    );
};

export default AbaTeam;
