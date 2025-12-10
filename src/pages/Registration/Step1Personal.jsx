import { useContext } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { RegistrationContext } from "../../context/RegistrationContext";

export default function Step1Personal() {
  const { data, setStepData, nextStep } = useContext(RegistrationContext);

  const schema = Yup.object({
    firstName: Yup.string().required("Required"),
    lastName: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
  });

  return (
    <Formik
      initialValues={data.personal}
      validationSchema={schema}
      onSubmit={(values) => {
        setStepData("personal", values);
        nextStep();
      }}
    >
      {({ errors, touched }) => (
        <Form className="p-6 space-y-3 border rounded">
          <h2 className="font-bold text-xl">Step 1: Personal Details</h2>
          <Field name="firstName" placeholder="First Name" className="border p-2 w-full" />
          {errors.firstName && touched.firstName && <div className="text-red-500">{errors.firstName}</div>}
          <Field name="lastName" placeholder="Last Name" className="border p-2 w-full" />
          {errors.lastName && touched.lastName && <div className="text-red-500">{errors.lastName}</div>}
          <Field name="email" placeholder="Email" className="border p-2 w-full" />
          {errors.email && touched.email && <div className="text-red-500">{errors.email}</div>}
          <button type="submit" className="bg-blue-500 text-white px-4 py-2">Next</button>
        </Form>
      )}
    </Formik>
  );
}
