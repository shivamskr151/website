import { validateField, validateForm } from "@/utils/validateForm";
import React, { useState } from "react";
import Image from "next/image";

const validationRules = {
  email: [
    { required: true, message: "Required Field" },
    { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email format" },
  ],
  first_name: [{ required: true, message: "Required Field" }],
  last_name: [{ required: true, message: "Required Field" }],
  resume: [{ required: true, message: "Resume picture is required" }],
  bio: [{ required: true, message: "Required Field" }],
  mobile: [{ required: false, message: "Required Field" }],
  role: [{ required: true, message: "Required Field" }],
  company_name: [{ required: true, message: "Required Field" }],
};

const JoinTeamForm = () => {
  const [formData, setFormData] = useState<any>({
    first_name: "",
    last_name: "",
    role: "",
    company_name: "",
    email: "",
    mobile: "",
    resume: null,
    bio: "",
  });

  const [step, setStep] = useState("Submit");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const onChangeHandler = (value: any, name: string) => {
    setFormData({ ...formData, [name]: value });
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
        try {
          let {
            resume,
            first_name,
            last_name,
            role,
            company_name,
            email,
            mobile,
            bio,
          } = formData;

          let form = new FormData();
          form.append("file", resume);
          form.append("first_name", first_name);
          form.append("last_name", last_name);
          form.append("role", role);
          form.append("company_name", company_name);
          form.append("email", email);
          form.append("mobile", mobile);
          form.append("bio", bio);

          setStep("Submitting...");
          const response = await fetch(`${process.env.backend_url}/api/joiners`, {
            method: "POST",
            body: form,
          });

          if (response.ok) {
            setFormData({
              first_name: "",
              last_name: "",
              role: "",
              company_name: "",
              email: "",
              mobile: "",
              resume: null,
              bio: "",
            });
          }
        } catch (err) {
          console.log(err);
        } finally {
          setStep("Submit");
        }
      } else {
        setErrors(validationErrors);
      }
    } catch (error) {
      setErrors({});
    }
  };

  return (
    <form
      className="w-full space-y-8 py-12 px-4 md:py-12 md:px-20"
      onSubmit={onSubmitHandler}
    >
      <div className="space-y-2 flex flex-col items-center justify-center">
        <h2 className="font-poppins font-semibold text-2xl text-white">
          Join VariPhi
        </h2>
        <p className="font-poppins text-sm text-white text-center">
          Democratizing AI: Unleash the Power of Data
        </p>
      </div>

      <div className="w-full flex flex-col lg:flex-row justify-between space-y-6 lg:space-y-0 lg:space-x-24 items-center">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="First Name*"
            className={`p-2 border rounded-2xl bg-[#242323] focus:outline-none ${errors.first_name ? 'border-red-500' : 'border-[#D4D1D1]'}`}
            value={formData.first_name}
            onChange={(e) => onChangeHandler(e.target.value, "first_name")}
            required
          />

          <input
            type="text"
            placeholder="Last Name*"
            className={`p-2 border rounded-2xl bg-[#242323] focus:outline-none ${errors.last_name ? 'border-red-500' : 'border-[#D4D1D1]'}`}
            value={formData.last_name}
            onChange={(e) => onChangeHandler(e.target.value, "last_name")}
            required
          />

          <input
            type="text"
            placeholder="Current Role*"
            className={`p-2 border rounded-2xl bg-[#242323] focus:outline-none ${errors.role ? 'border-red-500' : 'border-[#D4D1D1]'}`}
            value={formData.role}
            onChange={(e) => onChangeHandler(e.target.value, "role")}
            required
          />

          <input
            type="text"
            placeholder="Current Company Name*"
            className={`p-2 border rounded-2xl bg-[#242323] focus:outline-none ${errors.company_name ? 'border-red-500' : 'border-[#D4D1D1]'}`}
            value={formData.company_name}
            onChange={(e) => onChangeHandler(e.target.value, "company_name")}
            required
          />

          <input
            type="email"
            placeholder="Email*"
            className={`p-2 border rounded-2xl bg-[#242323] focus:outline-none ${errors.email ? 'border-red-500' : 'border-[#D4D1D1]'}`}
            value={formData.email}
            onChange={(e) => onChangeHandler(e.target.value, "email")}
            required
          />

          <input
            type="text"
            placeholder="Mobile (Optional)"
            className={`p-2 border rounded-2xl bg-[#242323] focus:outline-none ${errors.mobile ? 'border-red-500' : 'border-[#D4D1D1]'}`}
            value={formData.mobile}
            onChange={(e) => onChangeHandler(e.target.value, "mobile")}
          />
        </div>
        <div className="w-full lg:w-[550px] relative">
          <input
            type="file"
            accept="application/pdf"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer focus:outline-none"
            onChange={(e: any) => onChangeHandler(e.target.files[0], "resume")}
          />
          <div className={`w-full flex flex-col justify-center items-center space-y-4 h-44 p-2 border rounded-2xl bg-[#242323] text-[#D4D1D1] ${errors.resume ? 'border-red-500' : 'border-[#D4D1D1]'}`}>
            <Image
              src="/assets/pdf-file.png"
              width={60}
              height={60}
              alt="avatar"
            />
            <p className="font-poppins text-xs text-[#9B9898]">
              {formData.resume ? formData.resume.name : "Upload Resume"}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="font-poppins text-[#9B9898]" htmlFor="bio">
          Describe yourself in 100 words*
        </label>

        <textarea
          className={`w-full h-36 p-2 border rounded-2xl bg-[#242323] focus:outline-none ${errors.bio ? 'border-red-500' : 'border-[#D4D1D1]'}`}
          value={formData.bio}
          onChange={(e) => onChangeHandler(e.target.value, "bio")}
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

export default JoinTeamForm;
