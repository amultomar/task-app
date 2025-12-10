import { useContext } from "react";
import { RegistrationContext } from "../../context/RegistrationContext";

export default function Step4Review() {
  const { data, prevStep, submitAll } = useContext(RegistrationContext);

  return (
    <div className="p-6 space-y-3 border rounded">
      <h2 className="font-bold text-xl">Step 4: Review & Submit</h2>

      <div>
        <h3 className="font-semibold">Personal Details</h3>
        <pre>{JSON.stringify(data.personal, null, 2)}</pre>
      </div>

      <div>
        <h3 className="font-semibold">Address Details</h3>
        <pre>{JSON.stringify(data.address, null, 2)}</pre>
      </div>

      <div>
        <h3 className="font-semibold">Documents</h3>
        {data.documents ? data.documents.name : "No file uploaded"}
      </div>

      <div className="flex gap-2 mt-4">
        <button onClick={prevStep} className="bg-gray-500 text-white px-4 py-2">Back</button>
        <button onClick={submitAll} className="bg-green-500 text-white px-4 py-2">Submit</button>
      </div>
    </div>
  );
}
