import { useContext } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { RegistrationContext } from "../../context/RegistrationContext";

export default function Step2Address() {
  const { data, setStepData, nextStep, prevStep } = useContext(RegistrationContext);

  const schema = Yup.object({
    city: Yup.string().required("Required"),
    state: Yup.string().required("Required"),
    country: Yup.string().required("Required"),
  });

  return (
    <Formik
      initialValues={data.address}
      validationSchema={schema}
      onSubmit={(values) => {
        setStepData("address", values);
        nextStep();
      }}
    >
      {({ errors, touched }) => (
        <Form className="p-6 space-y-3 border rounded">
          <h2 className="font-bold text-xl">Step 2: Address Details</h2>
          <Field name="city" placeholder="City" className="border p-2 w-full" />
          {errors.city && touched.city && <div className="text-red-500">{errors.city}</div>}
          <Field name="state" placeholder="State" className="border p-2 w-full" />
          {errors.state && touched.state && <div className="text-red-500">{errors.state}</div>}
          <Field name="country" placeholder="Country" className="border p-2 w-full" />
          {errors.country && touched.country && <div className="text-red-500">{errors.country}</div>}
          <div className="flex gap-2">
            <button type="button" onClick={prevStep} className="bg-gray-500 text-white px-4 py-2">Back</button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2">Next</button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
