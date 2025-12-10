import { useContext } from "react";
import { RegistrationContext } from "../context/RegistrationContext";

export const useStepper = () => {
  const { step, nextStep, prevStep } = useContext(RegistrationContext);
  return { step, nextStep, prevStep };
};
