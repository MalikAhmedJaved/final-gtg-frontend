import PrivacyPolicyContainer from "@/Components/Elements/PrivacyPolicyContainer";
import MainLayout from "@/Layouts/MainLayout";
import React from "react";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";

import black_child from "../../images/Illustrations/black_child.png";
import greenFlowerRight from "../../images/Illustrations/blue_flower_right.png";
import greenFlowerLeft from "../../images/Illustrations/blue_flower_left.png";
import greenButterfly from "../../images/Illustrations/green_butterfly.png";

const PrivacyPolicy = (props) => {
    return (
        <MainLayout
            title="Privacy Policy"
            headerDesc="Glory To God PPEC Facility"
            uniqueTitle={true}
            illustration={{
                schema: black_child,
                className:
                    "right-0 md:right-24 xl:right-32 -bottom-36 -bottom-52 lg:-bottom-28 max-w-[170px] md:max-w-[220px] lg:max-w-[350px]",
            }}
        >
            <div className="relative container mx-auto pb-20 pt-14 mb-10 md:mb-20 md:py-20 px-5">
                <div className="md:max-w-[85%] xl:max-w-[75%] mx-auto flex flex-col gap-10">
                    {props.policies.map((policy) => (
                        <PrivacyPolicyContainer title={policy.title} key={policy.id}>
                            <div>
                                <ReactMarkdown>
                                    {policy.description}
                                </ReactMarkdown>
                            </div>
                        </PrivacyPolicyContainer>
                    ))}
                </div>
                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] right-0 top-[40%]"
                    src={greenButterfly}
                    alt=""
                />
            </div>
            <div className="relative container mx-auto">
                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] left-0 -bottom-5"
                    src={greenFlowerLeft}
                    alt=""
                />
                <img
                    className="absolute -z-10 max-w-[80px] sm:max-w-[100px] md:max-w-[150px] right-0 -bottom-5"
                    src={greenFlowerRight}
                    alt=""
                />
            </div>
        </MainLayout>
    );
};

export default PrivacyPolicy;
