import React from "react";
import ContactForm from "@/Components/Pages/Contact/ContactForm";
import MainLayout from "@/Layouts/MainLayout";
import { useTranslation } from "react-i18next";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";
import "../../css/alert.css";

import grayFlowerRight from "../../images/Illustrations/gray_flower_right.png";
import grayFlowerLeft from "../../images/Illustrations/gray_flower_left.png";
import flowerGreen from "../../images/Illustrations/green_flower_right.png";
import flowerGreenLeft from "../../images/Illustrations/green_flower_left.png";
import planChild from "../../images/Illustrations/plane_child.png";

const ContactUs = (props) => {
    const data = props.data;
    const { t } = useTranslation();

    return (
        <MainLayout
            title="Contact Us"
            headerDesc={t("Metas.Description.Contact Us")}
            uniqueTitle={true}
            illustration={{
                schema: grayFlowerRight,
                className:
                    "right-0 bottom-0 max-w-[100px] md:max-w-[150px] xl:max-w-[200px]",
            }}
            description="Please contact us for questions and to schedule a visit."
        >
            <div className="relative container mx-auto pb-20 mb-10 sm:pt-14 md:mb-20 px-5">
                <div className="md:max-w-[85%] xl:max-w-[80%] mx-auto flex flex-col-reverse lg:flex-row gap-16">
                    <div className="flex flex-col items-center gap-12 xl:gap-20 lg:max-w-[500px]">
                        <div className="flex flex-col gap-3 sm:text-lg max-w-[450px]">
                            <ReactMarkdown>{data.description}</ReactMarkdown>
                        </div>
                        <div className="flex flex-col items-center fit-element gap-10">
                            <a
                                href="https://maps.app.goo.gl/mq5F2T2x58bdz9iC6?g_st=ic"
                                target="_blank"
                                className="button-rounded w-full text-center"
                            >
                                {t("Button.Miami Location")}
                            </a>
                            <a
                                href="https://maps.app.goo.gl/mq5F2T2x58bdz9iC6?g_st=ic"
                                target="_blank"
                                className="button-rounded w-full text-center"
                            >
                                {t("Button.Fort Lauderdale Location")}
                            </a>
                            <a
                                href="tel:+13052005073"
                                className="button-rounded w-full text-center"
                            >
                                {t("Button.Call us now")}
                            </a>
                            <a
                                href="https://calendly.com/glorytogodmiami/free-ppec-consultation-your-child-s-future"
                                target="_blank"
                                className="button-rounded"
                            >
                                {t("Button.Book a free tour")}
                            </a>
                        </div>
                        <div className="fit-element flex gap-10">
                            <a
                                href="https://instagram.com/glorytogodmiami?igshid=YmMyMTA2M2Y="
                                target="_blank"
                                className="fit-element"
                            >
                                <FaInstagram className="social-icon text-3xl text-black hover:text-gray-500" />
                            </a>
                            <a
                                href="https://www.facebook.com/gtgppec?mibextid=LQQJ4d"
                                target="_blank"
                                className="fit-element"
                            >
                                <FaFacebook className="social-icon text-3xl text-black hover:text-gray-500" />
                            </a>
                            <a
                                href="https://www.youtube.com/channel/UC4zw5oAn1QGFGcGCscPOeww"
                                target="_blank"
                                className="fit-element"
                            >
                                <FaYoutube className="social-icon text-3xl text-black hover:text-gray-500" />
                            </a>
                        </div>

                        <div className="flex items-center justify-center">
                            <img src={planChild} alt="Child in plane" />
                        </div>
                    </div>
                    <ContactForm welcome_message={data.welcome_message} />
                </div>

                <img
                    className="absolute -z-10 max-w-[70px] sm:max-w-[90px] md:max-w-[120px] left-0 top-[20%]"
                    src={flowerGreenLeft}
                    alt="flower illustration"
                />
                <img
                    className="absolute -z-10 max-w-[100px] md:max-w-[150px] xl:max-w-[200px] left-0 bottom-0"
                    src={grayFlowerLeft}
                    alt="flower illustration"
                />
            </div>
            <div className="relative container mx-auto">
                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] right-0 bottom-0"
                    src={flowerGreen}
                    alt="flower illustration"
                />
            </div>
        </MainLayout>
    );
};

export default ContactUs;
