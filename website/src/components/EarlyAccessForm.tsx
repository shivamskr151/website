import { validateField, validateForm } from "@/utils/validateForm";
import React, { useState } from "react";

const validationRules = {
  email: [
    { required: true, message: "Required Field" },
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email format" },
  ],
  first_name: [{ required: true, message: "Required Field" }],
  last_name: [{ required: true, message: "Required Field" }],
  designation: [{ required: true, message: "Required Field" }],
  company_name: [{ required: true, message: "Required Field" }],
  mobile: [{ required: false, message: "Required Field" }],
  exp: [{ required: true, message: "Required Field" }],
  revenue: [{ required: true, message: "Required Field" }],
};

const EarlyAccessForm = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    designation: "",
    company_name: "",
    email: "",
    mobile: "",
    revenue: "",
    exp: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState("Submit");

  const onChangeHandler = (value: string | boolean, name: string) => {
    setFormData({ ...formData, [name]: value });
    // Validate field on change
    const fieldErrors = validateField(name, value, validationRules);

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: fieldErrors.length > 0 ? fieldErrors[0] : "",
    }));
  };

  const onSubmitHandler = async (e: any) => {
    e.preventDefault();
    try {
      const validationErrors = validateForm(formData, validationRules);
      if (Object.keys(validationErrors).length === 0) {
        setStep("Submitting...");
        const response = await fetch(`${process.env.backend_url}/api/client`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setFormData({
            first_name: "",
            last_name: "",
            designation: "",
            company_name: "",
            email: "",
            mobile: "",
            revenue: "",
            exp: "",
          });
        }
      } else {
        setErrors(validationErrors);
      }
    } catch (error) {
      setErrors({});
    } finally {
      setStep("Submit");
    }
  };

  const getInputClass = (name: string) => {
    return `px-2 text-black py-1 border rounded-2xl ${
      errors[name] ? "border-red-500" : "border-[#D4D1D1]"
    }`;
  };

  return (
    <form
      className="h-w-full w-full space-y-4 px-8 py-8"
      onSubmit={onSubmitHandler}
    >
      <div className="space-y-2">
        <h2 className="font-poppins font-semibold text-2xl text-black">
          Let’s get started
        </h2>
        <p className="font-poppins text-base text-black">
          Get notified about exclusive access to the platform
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 ">
        <input
          type="text"
          placeholder="First Name*"
          className={getInputClass("first_name")}
          value={formData.first_name}
          onChange={(e) => onChangeHandler(e.target.value, "first_name")}
          required
        />

        <input
          type="text"
          placeholder="Last Name*"
          className={getInputClass("last_name")}
          value={formData.last_name}
          onChange={(e) => onChangeHandler(e.target.value, "last_name")}
          required
        />

        <input
          type="text"
          placeholder="Designation*"
          className={getInputClass("designation")}
          value={formData.designation}
          onChange={(e) => onChangeHandler(e.target.value, "designation")}
          required
        />

        <input
          type="text"
          placeholder="Company Name*"
          className={getInputClass("company_name")}
          value={formData.company_name}
          onChange={(e) => onChangeHandler(e.target.value, "company_name")}
          required
        />

        <input
          type="email"
          placeholder="Email*"
          className={getInputClass("email")}
          value={formData.email}
          onChange={(e) => onChangeHandler(e.target.value, "email")}
          required
        />

        <input
          type="text"
          placeholder="Mobile (Option)"
          className={getInputClass("mobile")}
          value={formData.mobile}
          onChange={(e) => onChangeHandler(e.target.value, "mobile")}
        />
      </div>

      <div>
        <label className="font-poppins text-sm text-black" htmlFor="revenue">
          Company stage (Revenue)*
        </label>
        <div className="grid grid-cols-2 text-[#D4D1D1] px-2 py-2">
          <div className="flex items-center">
            <input
              className="accent-[#ae1e9d] text-black"
              type="radio"
              name="revenue"
              value="< $30 Million"
              onChange={(e) => onChangeHandler(e.target.value, "revenue")}
            />
            <label className="ml-2">{"< $30 Million"}</label>
          </div>
          <div className="flex items-center">
            <input
              className="accent-[#ae1e9d] text-black"
              type="radio"
              name="revenue"
              value="$30 - 100 Million"
              onChange={(e) => onChangeHandler(e.target.value, "revenue")}
            />
            <label className="ml-2">$30 - 100 Million</label>
          </div>
          <div className="flex items-center">
            <input
              className="accent-[#ae1e9d] text-black"
              type="radio"
              name="revenue"
              value="$100 - 300 Million"
              onChange={(e) => onChangeHandler(e.target.value, "revenue")}
            />
            <label className="ml-2">$100 - 300 Million</label>
          </div>
          <div className="flex items-center">
            <input
              className="accent-[#ae1e9d] text-black"
              type="radio"
              name="revenue"
              value="> $300 Million"
              onChange={(e) => onChangeHandler(e.target.value, "revenue")}
            />
            <label className="ml-2">{">300 Million"}</label>
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <label className="font-poppins text-sm text-black" htmlFor="exp">
          Please share more about your project*
        </label>

        <textarea
          className={`w-full min-h-20 p-2 text-black border rounded-2xl ${
            errors["exp"] ? "border-red-500" : "border-[#D4D1D1]"
          }`}
          value={formData.exp}
          onChange={(e) => onChangeHandler(e.target.value, "exp")}
          required
        />
      </div>

      <div className="flex justify-center items-center">
        <button className="flex space-x-2 justify-center items-center bg-custom-gradient font-poppins font-extrabold text-[12px] md:text-[14px] w-40 md:w-48 py-2 text-white rounded-full">
          <span>{step}</span>
        </button>
      </div>
    </form>
  );
};

export default EarlyAccessForm;
