import { createContext, useState } from "react";

export const RegistrationContext = createContext();

export const RegistrationProvider = ({ children }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    personal: {},
    address: {},
    documents: null,
  });

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const setStepData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const submitAll = () => {
    const formData = new FormData();
    formData.append("personal", JSON.stringify(data.personal));
    formData.append("address", JSON.stringify(data.address));
    if (data.documents) {
      formData.append("documents", data.documents);
    }
    console.log("Final FormData ready for API:", formData);
    return formData;
  };

  return (
    <RegistrationContext.Provider
      value={{ step, nextStep, prevStep, setStepData, data, submitAll }}
    >
      {children}
    </RegistrationContext.Provider>
  );
};
