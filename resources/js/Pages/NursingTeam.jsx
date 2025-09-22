import PpecStaffCard from "@/Components/Elements/Cards/PpecStaffCard";
import MainLayout from "@/Layouts/MainLayout";
import React, { useEffect, useState } from "react";

import butterfly from "../../images/Illustrations/blue_butterfly.png";
import nube from "../../images/Illustrations/nube.png";
import butterflyGray from "../../images/Illustrations/butterfly.svg";
import { useTranslation } from "react-i18next";
import { usePage } from "@inertiajs/react";

const NursingTeam = (props) => {
    const { t } = useTranslation();
    const { app } = usePage().props;

    const nursing_team = props.nursing_team?.sort((a, b) => {
        if (a.attributes.position > b.attributes.position) {
            return 1;
        }
        if (a.attributes.position < b.attributes.position) {
            return -1;
        }
        return 0;
    });

    const perPage = 9;
    const [index, setIndex] = useState(0);
    const [activePage, setActivePage] = useState(1);

    const pages = Math.ceil(nursing_team?.length / perPage);

    useEffect(() => {
        window.scrollTo({
            top: 200,
            behavior: "smooth",
        });
    }, [activePage]);

    const pagination = () => {
        let arrayPage = new Array();
        for (let index = 1; index <= pages; index++) {
            arrayPage.push(index);
        }

        return arrayPage;
    };

    const changePage = (current) => {
        setActivePage(current);
        setIndex(perPage * (current - 1));
    };

    return (
        <MainLayout
            title="Nursing Team"
            description={t("Metas.Description.PPEC Staff")}
            illustration={{
                schema: butterfly,
                className:
                    "right-0 top-[12%] md:top-[30%] max-w-[100px] md:max-w-[150px] xl:max-w-[200px]",
            }}
        >
            <div className="relative container mx-auto pb-20 mb-10 pt-14 md:mb-20 md:py-20 px-5">
                <div
                    id="nursing"
                    className="max-w-[90%] md:max-w-[80%] lg:max-w-[75%] mx-auto pb-24"
                >
                    <img
                        className="w-full"
                        src={app.strapiBase + props.team_pic}
                        alt="Nursing Team Pic"
                    />
                </div>

                <div className="md:max-w-[90%] xl:max-w-[85%] mx-auto flex flex-col gap-12 md:gap-16">
                    <div className="flex flex-wrap items-center justify-center gap-14">
                        {nursing_team
                            ?.slice(index, index + perPage)
                            .map((member) => (
                                <PpecStaffCard
                                    member={member.attributes}
                                    key={member.id}
                                />
                            ))}
                    </div>

                    <div className="flex items-center justify-center py-14 md:py-24">
                        <div className="fit-element flex gap-5">
                            {pagination().map((page, index) => (
                                <button
                                    className={
                                        "font-bold py-2 px-4 border-black " +
                                        (activePage == page ? "border-b" : "")
                                    }
                                    key={index}
                                    onClick={() => changePage(page)}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] left-0 top-[40%]"
                    src={butterflyGray}
                    alt=""
                />
                <img
                    className="absolute -z-10 max-w-[150px] md:max-w-[200px] xl:max-w-[250px] right-0 bottom-0"
                    src={nube}
                    alt=""
                />
            </div>
        </MainLayout>
    );
};

export default NursingTeam;
