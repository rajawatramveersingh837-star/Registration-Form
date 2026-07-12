import { useState } from "react";
import { toast } from "react-toastify";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    contact: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const changeHandler = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submitHandler = (e) => {
    e.preventDefault();

    let isValidName = /^[a-zA-Z ]+$/;
    let isValidEmail =
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    let isValidContact =
      /^(?:(?:\+|0{0,2})91(\s*|[\-])?|[0]?)?([6789]\d{2}([ -]?)\d{3}([ -]?)\d{4})$/;
    let isValidPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,20}$/;

    let formErrors = {};

    const { name, email, address, contact, password } = formData;

    // Name
    if (!name.trim()) {
      formErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      formErrors.name = "Name must be at least 2 characters";
    } else if (!isValidName.test(name.trim())) {
      formErrors.name = "Invalid Name";
    }

    // Email
    if (!email.trim()) {
      formErrors.email = "Email is required";
    } else if (!isValidEmail.test(email.trim())) {
      formErrors.email = "Invalid Email";
    }

    // Address
    if (!address.trim()) {
      formErrors.address = "Address is required";
    }

    // Contact
    if (!contact.trim()) {
      formErrors.contact = "Contact is required";
    } else if (!isValidContact.test(contact.trim())) {
      formErrors.contact = "Invalid Contact Number";
    }

    // Password
    if (!password.trim()) {
      formErrors.password = "Password is required";
    } else if (!isValidPassword.test(password.trim())) {
      formErrors.password = "Password must contain uppercase, lowercase, number & special character";
    }

    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      toast.success("Form Submitted Successfully!");

      setFormData({
        name: "",
        email: "",
        address: "",
        contact: "",
        password: "",
      });

      setErrors({});
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-sky-100 to-blue-100">
      <form
        onSubmit={submitHandler}
        className="bg-white w-[420px] p-8 rounded-lg shadow-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-green-600">
          Registration Form
        </h1>

        <label htmlFor="n" className="font-semibold">
          Name:
        </label>
        <input
          type="text"
          id="n"
          placeholder="Enter your name"
          name="name"
          value={formData.name}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg outline-none"
        />
        <p className="text-red-600 text-sm mb-2">{errors.name}</p>

        <label htmlFor="e" className="font-semibold">
          Email:
        </label>
        <input
          type="text"
          id="e"
          placeholder="Enter your email"
          name="email"
          value={formData.email}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg outline-none"
        />
        <p className="text-red-600 text-sm mb-2">{errors.email}</p>

        <label htmlFor="a" className="font-semibold">
          Address:
        </label>
        <textarea
          id="a"
          name="address"
          placeholder="Enter your address"
          value={formData.address}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg resize-none outline-none"
        ></textarea>
        <p className="text-red-600 text-sm mb-2">{errors.address}</p>

        <label htmlFor="c" className="font-semibold">
          Contact:
        </label>
        <input
          type="tel"
          id="c"
          placeholder="Enter your contact"
          name="contact"
          value={formData.contact}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg outline-none"
        />
        <p className="text-red-600 text-sm mb-2">{errors.contact}</p>

        <label htmlFor="p" className="font-semibold">
          Password:
        </label>
        <input
          type="password"
          id="p"
          placeholder="Enter your password"
          name="password"
          value={formData.password}
          onChange={changeHandler}
          className="w-full border-2 p-2 my-1 rounded-lg outline-none"
        />
        <p className="text-red-600 text-sm mb-4">{errors.password}</p>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Form;