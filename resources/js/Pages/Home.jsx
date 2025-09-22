import Footer from "@/Components/Partials/Footer";
import MainLayout from "@/Layouts/MainLayout";

import Heroe from "@/Components/Pages/Home/Heroe";
import WhyUs from "@/Components/Pages/Home/WhyUs";
import WhatWeDo from "@/Components/Pages/Home/WhatWeDo";
import MissionVisionValues from "@/Components/Pages/Home/MissionVisionValues";
import VisitAndService from "@/Components/Pages/Home/VisitAndService";
import Faq from "@/Components/Pages/Home/Faq";

import bottomHorizon from "../../images/Illustrations/horizon.png";
import { useTranslation } from "react-i18next";

export default function Home(props) {
    const homepage = props.homepage;
    const { t } = useTranslation();

    return (
        <MainLayout
            title="Home"
            description={t("Metas.Description.Home")}
        >
            <div className="relative min-h-screen">
                <Heroe />

                <section className="">
                    <WhyUs data={homepage.why_us} />
                </section>
                <section className="xl:py-10">
                    <WhatWeDo data={homepage.what_we_do} />
                </section>

                <section>
                    <MissionVisionValues
                        data={homepage.mission_vision_values}
                    />
                </section>

                <section>
                    <VisitAndService data={homepage.our_services} />
                </section>
            </div>
            <div className="relative">
                <section className="">
                    <Faq data={homepage.faq} />
                </section>
                <Footer />

                <img
                    className="absolute -z-20 bottom-0 w-full h-full md:h-[60%] object-cover"
                    src={bottomHorizon}
                    alt=""
                />
            </div>
        </MainLayout>
    );
}
