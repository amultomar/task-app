import { useContext } from "react";
import { RegistrationContext } from "../../context/RegistrationContext";

export default function Step3Documents() {
  const { setStepData, nextStep, prevStep, data } = useContext(RegistrationContext);

  const handleFileChange = (e) => {
    setStepData("documents", e.target.files[0]);
  };

  return (
    <div className="p-6 space-y-3 border rounded">
      <h2 className="font-bold text-xl">Step 3: Upload Documents</h2>
      <input type="file" onChange={handleFileChange} />
      <div className="flex gap-2 mt-4">
        <button onClick={prevStep} className="bg-gray-500 text-white px-4 py-2">Back</button>
        <button onClick={nextStep} className="bg-blue-500 text-white px-4 py-2">Next</button>
      </div>
    </div>
  );
}
