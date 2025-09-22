import React from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const FaqAccordion = ({question, answer = ""}) => {
    const [expanded, setExpanded] = React.useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };
    return (
        <Accordion
            expanded={expanded === "panel1"}
            onChange={handleChange("panel1")}
            className="!rounded-[40px] border border-black before:hidden"
        >
            <AccordionSummary
                expandIcon={<ExpandMoreIcon className="fit-element" />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                className="sm:!py-1 sm:!px-5 md:!px-10"
            >
                <Typography
                    sx={{ width: "100%", flexShrink: 0 }}
                    className="text-center !text-sm sm:!text-base md:!text-lg xl:!text-xl"
                >
                    {question}
                </Typography>
            </AccordionSummary>
            <AccordionDetails className="md:!px-10">
                <Typography className="!text-xs sm:!text-sm md:!text-base">
                    {answer}
                </Typography>
            </AccordionDetails>
        </Accordion>
    );
};

export default FaqAccordion;
