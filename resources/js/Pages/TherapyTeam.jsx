import React from "react";
import MainLayout from "@/Layouts/MainLayout";
import { useTranslation } from "react-i18next";
import HeadOfTherapy from "@/Components/Pages/TherapyTeam/HeadOfTherapy";
import TherapyTeamCard from "@/Components/Elements/Cards/TherapyTeamCard";
import flowerLeft from "../../images/Illustrations/ml_flower_left.png";
import flowerRight from "../../images/Illustrations/ml_flower_right.png";

const TherapyTeam = (props) => {
    const { t } = useTranslation();

    const therapy_team_members = props.therapy_team?.sort((a, b) => {
        return a.id - b.id;
    });

    const head_of_therapy = therapy_team_members.filter(
        (member) => member.attributes.head_of_therapy
    );
    const physical_therapy_team_members = therapy_team_members.filter(
        (member) => member.attributes.team == "Physical Therapy Team"
    );
    const speech_therapy_team_members = therapy_team_members.filter(
        (member) => member.attributes.team == "Speech Therapy Team"
    );
    const occupational_therapy_team_members = therapy_team_members.filter(
        (member) => member.attributes.team == "Occupational Therapy Team"
    );

    return (
        <MainLayout
            title="Therapy Team"
            description={t("Metas.Description.Therapy Team")}
        >
            <div className="relative container mx-auto pb-20 mb-10 pt-14 md:mb-20 flex flex-col gap-20 md:gap-32">
                <div className="relative">
                    <HeadOfTherapy member={head_of_therapy[0].attributes} />

                    <img
                        className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[130px] right-0 -bottom-48"
                        src={flowerRight}
                        alt="Right Flower Illustration"
                    />
                    <img
                        className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[130px] left-0 -bottom-42"
                        src={flowerLeft}
                        alt="Left Flower Illustration"
                    />
                </div>

                <div className="relative xl:pt-14 flex flex-col gap-16 md:gap-24 xl:gap-32 pb-16 md:pb-32">
                    <TherapyTeamCard
                        title={"Physical Therapy Team"}
                        members={physical_therapy_team_members}
                    />
                    <TherapyTeamCard
                        title={"Speech Therapy Team"}
                        members={speech_therapy_team_members}
                    />
                    <TherapyTeamCard
                        title={"Occupational Therapy Team"}
                        members={occupational_therapy_team_members}
                    />
                </div>

                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[130px] left-0 bottom-0"
                    src={flowerLeft}
                    alt="Left Flower Illustration"
                />
            </div>
        </MainLayout>
    );
};

export default TherapyTeam;
