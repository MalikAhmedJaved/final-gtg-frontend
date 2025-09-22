import TutorialCard from "@/Components/Elements/Cards/TutorialCard";
import React, { useEffect, useState } from "react";

const TutorialsTab = ({ tutorials }) => {
    const perPage = 6;
    const [index, setIndex] = useState(0);
    const [activePage, setActivePage] = useState(1);

    const pages = Math.ceil(tutorials.length / perPage);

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
        <div className="flex flex-col ">
            <div className="divide divide-y lg:divide-y-0">
                {tutorials.slice(index, index + perPage).map((tutorial) => (
                    <TutorialCard
                        tutorial={tutorial.attributes}
                        key={tutorial.id}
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
    );
};

export default TutorialsTab;
