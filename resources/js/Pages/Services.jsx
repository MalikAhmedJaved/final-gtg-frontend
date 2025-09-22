import ServiceCard from "@/Components/Elements/Cards/ServiceCard";
import MainLayout from "@/Layouts/MainLayout";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import nube from "../../images/Illustrations/nube.png";
import flowerRight from "../../images/Illustrations/flower_right.png";
import flowerLeft from "../../images/Illustrations/flower_left.png";

const Services = (props) => {
    const { t } = useTranslation();

    const services = props.services;

    const perPage = 7;
    const [index, setIndex] = useState(0);
    const [activePage, setActivePage] = useState(1);

    const pages = Math.ceil(services.length / perPage);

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
            title="Our Services"
            description={t("Metas.Description.Our Services")}
            illustration={{
                schema: nube,
                className:
                    "right-0 top-[20%] md:top-[35%] max-w-[120px] md:max-w-[200px] xl:max-w-[250px]",
            }}
        >
            <div className="relative container mx-auto pb-20 mb-10 md:mb-20 py-20 px-5">
                <div className="divide divide-y divide-black border-t border-b border-black">
                    {services.slice(index, index + perPage).map((service) => (
                        <ServiceCard
                            title={service.attributes.title}
                            description={service.attributes.description}
                            link={service.attributes.link}
                            image={service.attributes.image.data.attributes.url}
                            key={service.id}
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
                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[130px] right-0 bottom-0"
                    src={flowerRight}
                    alt=""
                />
                <img
                    className="absolute -z-10 max-w-[65px] sm:max-w-[85px] md:max-w-[110px] left-0 bottom-0"
                    src={flowerLeft}
                    alt=""
                />
            </div>
        </MainLayout>
    );
};

export default Services;
