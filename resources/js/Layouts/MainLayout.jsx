import Head from "@/Components/Head";
import Footer from "@/Components/Partials/Footer";
import Header from "@/Components/Partials/Header";
import { usePage } from "@inertiajs/react";
import { Suspense, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export default function MainLayout({
    children,
    title = "Home",
    headerDesc = "",
    uniqueTitle = false,
    illustration = "",
    description = "",
    keywords = ""
}) {
    const { url, component } = usePage();
    const [language, setLanguage] = useState(route().params.locale);
    const { t, i18n } = useTranslation();

    useEffect(() => {
        if (language != route().params.locale) {
            setLanguage(route().params.locale);
            i18n.changeLanguage(language);
        }
    }, [url]);
    useEffect(() => {
        i18n.changeLanguage(language);
    }, []);

    return (
        <Suspense
            fallback={
                <div className="absolute bg-black flex items-center justify-center h-screen w-screen ">
                    <span className="text-white text-4xl fit-element">
                        Loading...
                    </span>
                </div>
            }
        >
            <Head title={title} description={description} keywords={keywords} />

            <div className="relative">
                <Header
                    title={title}
                    headerDesc={headerDesc}
                    uniqueTitle={uniqueTitle}
                    illustration = {illustration}
                />

                <div
                    className={
                        "relative min-h-screen " +
                        (component !== "Home" ? "pt-10 md:pt-24" : "")
                    }
                >
                    {children}
                </div>
                <div>{component !== "Home" ? <Footer /> : ""}</div>
            </div>
        </Suspense>
    );
}
