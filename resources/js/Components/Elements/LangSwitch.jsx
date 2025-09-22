import React from "react";
import enIcon from "../../../images/lang/en.svg";
import esIcon from "../../../images/lang/es.svg";
import htIcon from "../../../images/lang/ht.svg";
import Lang from "./Lang";
import { usePage } from "@inertiajs/react";

const LangSwitch = () => {
    const {component} = usePage();
    return (
        <div className={"flex flex-col gap-4 pt-10 " + (component != "Home" ? "absolute left-8" : "")}>
            <Lang
                title={"English"}
                icon={enIcon}
                route={route(route().current(), { locale: "en" })}
            />
            <Lang
                title={"Spanish"}
                icon={esIcon}
                route={route(route().current(), { locale: "es" })}
            />
            <Lang
                title={"Creole"}
                icon={htIcon}
                route={route(route().current(), { locale: "ht" })}
            />
        </div>
    );
};

export default LangSwitch;
