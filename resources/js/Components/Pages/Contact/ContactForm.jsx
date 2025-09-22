import ThanksPopUp from "@/Components/Elements/ThanksPopUp";
import { router } from "@inertiajs/react";
import { Alert, Snackbar } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { ReactMarkdown } from "react-markdown/lib/react-markdown";

const ContactForm = ({ welcome_message }) => {
    const { t } = useTranslation();

    const [openAlert, setOpenAlert] = useState(false);
    const [openError, setOpenError] = useState("");
    const {
        register,
        handleSubmit,
        formState,
        formState: { errors, isSubmitSuccessful },
        reset,
    } = useForm();

    useEffect(() => {
        if (isSubmitSuccessful) {
            reset({
                name: "",
                email: "",
                phone: "",
                child_year: "",
                diagnosis: "",
                medication: "",
                location: "",
                message: "",
            });
        }
    }, [formState, reset]);

    const onSubmit = (data) => {
        router.post(route("contact.submitted"), data, {
            preserveState: true,
            preserveScroll: true,
            onSuccess: () => {
                setOpenAlert(true);
            },
        });
    };

    const handleCloseError = () => {
        setOpenError("");
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="border border-black divide divide-y divide-black flex flex-col mb-7 md:mb-14"
        >
            <ThanksPopUp openModal={openAlert} />

            {setOpenError ? (
                <Snackbar
                    anchorOrigin={{ vertical: "top", horizontal: "right" }}
                    open={openError ? true : false}
                    autoHideDuration={6000}
                    onClose={handleCloseError}
                >
                    <Alert onClose={handleCloseError} severity="error">
                        {openError}
                    </Alert>
                </Snackbar>
            ) : (
                ""
            )}

            <div className="flex flex-col gap-5 p-7 md:p-12">
                <h4 className="font-bold text-xl uppercase">
                    {t("Title.WELCOME!")}
                </h4>
                <ReactMarkdown>{welcome_message}</ReactMarkdown>
            </div>

            <div>
                <input
                    type="text"
                    placeholder={t("Form.Name")}
                    className={
                        errors.name ? "outline outline-2 outline-red-600" : ""
                    }
                    {...register("name", { required: true })}
                />
                {errors.name && (
                    <p className="error-msg">Please enter your name.</p>
                )}
            </div>
            <div>
                <input
                    type="email"
                    className={
                        errors.email ? "outline outline-2 outline-red-600" : ""
                    }
                    {...register("email", { required: true })}
                    placeholder={t("Form.Email Address")}
                />
                {errors.email && (
                    <p className="error-msg">Please enter your email.</p>
                )}
            </div>
            <div>
                <input
                    type="text"
                    className={
                        errors.phone ? "outline outline-2 outline-red-600" : ""
                    }
                    {...register("phone", { required: true })}
                    placeholder={t("Form.Phone number")}
                />
                {errors.phone && (
                    <p className="error-msg">Please enter your phone number.</p>
                )}
            </div>

            <div>
                <select
                    className={
                        errors.child_year
                            ? "outline outline-2 outline-red-600"
                            : ""
                    }
                    {...register("child_year", { required: true })}
                >
                    <option value="">{t("Form.How Old is your Child?")}</option>
                    <option value="0-5 years">0-5 years</option>
                    <option value="6-12 years">6-12 years</option>
                    <option value="13-17 years">13-17 years</option>
                    <option value="18-21 years">18-21 years</option>
                </select>
                {errors.child_year && (
                    <p className="error-msg">Please choose a range of age.</p>
                )}
            </div>
            <div>
                <select
                    className={
                        errors.diagnosis
                            ? "outline outline-2 outline-red-600"
                            : ""
                    }
                    {...register("diagnosis", { required: true })}
                >
                    <option value="">{"Diagnosis of your child"}</option>
                    <option value="Cerebral Palsy">{"Cerebral Palsy"}</option>
                    <option value="Cancer">{"Cancer"}</option>
                    <option value="Seizures">{"Seizures"}</option>
                    <option value="Prematurity">{"Prematurity"}</option>
                    <option value="Failure to Thrive">
                        {"Failure to Thrive"}
                    </option>
                    <option value="Genetic Abnormalities">
                        {"Genetic Abnormalities"}
                    </option>
                    <option value="Tracheostomies">{"Tracheostomies"}</option>
                    <option value="Post Surgical Care">
                        {"Post Surgical Care"}
                    </option>
                    <option value="Gastroesophageal Reflux">
                        {"Gastroesophageal Reflux"}
                    </option>
                    <option value="Feeding Problems">
                        {"Feeding Problems"}
                    </option>
                    <option value="Respiratory Diseases and Disorders">
                        {"Respiratory Diseases and Disorders"}
                    </option>
                    <option value="Muscular Dystrophies">
                        {"Muscular Dystrophies"}
                    </option>
                    <option value="G-Tube">{"G-Tube"}</option>
                    <option value="Medication Monitoring">
                        {"Medication Monitoring"}
                    </option>
                    <option value="Heart Disease">{"Heart Disease"}</option>
                    <option value="Developmental Delay">
                        {"Developmental Delay"}
                    </option>
                    <option value="Metabolic Disorders">
                        {"Metabolic Disorders"}
                    </option>
                    <option value="Microcephaly">{"Microcephaly"}</option>
                    <option value="Diabetes">{"Diabetes"}</option>
                    <option value="Kidney Disease">{"Kidney Disease"}</option>
                    <option value="IV Therapy">{"IV Therapy"}</option>
                    <option value="Apnea Monitoring">
                        {"Apnea Monitoring"}
                    </option>
                </select>
                {errors.diagnosis && (
                    <p className="error-msg">
                        Please let us know the diagnosis of your child.
                    </p>
                )}
            </div>
            <div>
                <select
                    className={
                        errors.medication
                            ? "outline outline-2 outline-red-600"
                            : ""
                    }
                    {...register("medication", { required: true })}
                >
                    <option value="">{t("Form.Do you have medicaid?")}</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                </select>
                {errors.medication && (
                    <p className="error-msg">
                        Please let us know if you have medicaid.
                    </p>
                )}
            </div>
            <div>
                <select
                    className={
                        errors.location
                            ? "outline outline-2 outline-red-600"
                            : ""
                    }
                    {...register("location", { required: true })}
                >
                    <option value="">{"Location Of interest"}</option>
                    <option value="Miami">Miami</option>
                    <option value="Ft. Lauderdale">Fort Lauderdale</option>
                </select>
                {errors.location && (
                    <p className="error-msg">
                        Please let us know your location of interest.
                    </p>
                )}
            </div>

            <div>
                <textarea
                    className={
                        errors.message
                            ? "outline outline-2 outline-red-600"
                            : ""
                    }
                    {...register("message", { required: true })}
                    cols="30"
                    rows="10"
                    placeholder={t("Form.Your Message")}
                ></textarea>
                {errors.message && (
                    <p className="error-msg">Please enter your message.</p>
                )}
            </div>

            <div className="flex items-center justify-center py-8 md:py-10 lg:py-14">
                <button type="submit" className="button-rounded">
                    {t("Button.Submit")}
                </button>
            </div>
        </form>
    );
};

export default ContactForm;
