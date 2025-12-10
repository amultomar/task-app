import { useContext } from "react";
import { RegistrationContext } from "../context/RegistrationContext";
import Step1Personal from "./Registration/Step1Personal";
import Step2Address from "./Registration/Step2Address";
import Step3Documents from "./Registration/Step3Documents";
import Step4Review from "./Registration/Step4Review";

export default function RegistrationPage() {
  const { step } = useContext(RegistrationContext);

  return (
    <div className="p-6">
      {step === 1 && <Step1Personal />}
      {step === 2 && <Step2Address />}
      {step === 3 && <Step3Documents />}
      {step === 4 && <Step4Review />}
    </div>
  );
}
