import TutorialsTab from "@/Components/Pages/Tutorials/TutorialsTab";
import MainLayout from "@/Layouts/MainLayout";
import { Box, Tab, Tabs } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";

import flowerLeft from "../../images/Illustrations/flower_left.png";
import flowerRight from "../../images/Illustrations/flower_right.png";
import flowerCut from "../../images/Illustrations/flower_cut.png";
import butterfly from "../../images/Illustrations/transparent_butterfly.png";

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

const Tutorials = (props) => {
    const { t } = useTranslation();

    const tutorials = props.tutorials;
    const therapy_tutorials = tutorials.filter(
        (tutorial) => tutorial.attributes.therapy_tutorial
    ).sort((a, b) => {
        if (a.id < b.id) {
            return 1;
        }
        if (a.id > b.id) {
            return -1;
        }
        return 0;
    });
    const nursing_tutorial = tutorials.filter(
        (tutorial) => !tutorial.attributes.therapy_tutorial
    );

    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <MainLayout title="Tutorials" description={t("Metas.Description.Tutorials")} uniqueTitle={true}>
            <div className="relative container mx-auto pb-20 pt-14 mb-10 md:mb-20 md:py-14">
                <div className="md:max-w-[95%] xl:max-w-[85%] mx-auto flex flex-col gap-5 md:gap-16">
                    <div className="flex items-center justify-center">
                        <Tabs
                            value={value}
                            onChange={handleChange}
                            aria-label="tutorials"
                            className="tutorials-tabs"
                        >
                            <Tab
                                className="tutorials-tab"
                                label={t("Button.Therapy tutorials")}
                            />
                            <Tab
                                className="tutorials-tab"
                                label={t("Button.Nursing tutorials")}
                            />
                        </Tabs>
                    </div>
                    <div>
                        <TabPanel value={value} index={0}>
                            <TutorialsTab tutorials={therapy_tutorials} />
                        </TabPanel>
                        <TabPanel value={value} index={1}>
                            <TutorialsTab tutorials={nursing_tutorial} />
                        </TabPanel>
                    </div>
                </div>

                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] left-0 top-0"
                    src={flowerLeft}
                    alt=""
                />

                <img
                    className="absolute -z-10 max-w-[100px] sm:max-w-[150px] md:max-w-[250px] xl:max-w-[350px] right-0 -top-32 xl:-top-56"
                    src={butterfly}
                    alt=""
                />

                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] right-0 bottom-0"
                    src={flowerRight}
                    alt=""
                />
            </div>
            <div className="relative container mx-auto">
                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] left-14 bottom-0"
                    src={flowerCut}
                    alt=""
                />
            </div>
        </MainLayout>
    );
};

export default Tutorials;
