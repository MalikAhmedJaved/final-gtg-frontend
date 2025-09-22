import "./bootstrap";
import "../css/app.css";

import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";

import "./i18n";

const appName =
    window.document.getElementsByTagName("title")[0]?.innerText ||
    "Glory To God PPEC";

createInertiaApp({
    title: (title) => `${title ? title : ""} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: "#000000",
        delay: 10,
    },
});

window.onload = function videoControlsCheck() {
    let mainVideo = document.getElementById("mainVideo");
    let virtualTourVideo = document.getElementById("virtualTourVideo");
    let physicalTherapyVideo = document.getElementById("physicalTherapyVideo");
    let occupationalTherapyVideo = document.getElementById("occupationalTherapyVideo");
    if (mainVideo) {
        mainVideo.controls = false;
    }
    if (virtualTourVideo) {
        virtualTourVideo.controls = false;
    }
    if (physicalTherapyVideo) {
        physicalTherapyVideo.controls = false;
    }
    if (occupationalTherapyVideo) {
        occupationalTherapyVideo.controls = false;
    }

    addEventListener("scroll", function () {
        let doc = document;
        let htm = doc.documentElement;
        doc.querySelector(".mobileMenuContainer").style.backgroundColor =
            htm.scrollTop > 10 ? "#FFFFFFDD" : "";
    });
};