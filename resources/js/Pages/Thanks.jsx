import ThanksComponent from "@/Components/Elements/ThanksComponent";
import MainLayout from "@/Layouts/MainLayout";
import React from "react";
import { useTranslation } from "react-i18next";

const Thanks = () => {
    const { t } = useTranslation();
    return (
        <MainLayout
            title="Thanks"
            headerDesc={t("Metas.Description.Contact Us")}
            uniqueTitle={true}
            description="Please contact us for questions and to schedule a visit."
        >
            <div className="mx-auto max-w-3xl px-5">
                <ThanksComponent />
            </div>
        </MainLayout>
    );
};

export default Thanks;
