// src/Contact.jsx
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import Cookies from "js-cookie";
import "./App.css";

function Contact() {
  const formik = useFormik({
    initialValues: {
      Name: "",
      Email: "",
      Phone: "",
      Message: ""
    },
    validationSchema: Yup.object({
      Name: Yup.string()
        .required("⚠️ Name is required")
        .matches(/[A-Z]{2,}/, "Name must have at least 2 uppercase letters"),
      Email: Yup.string()
        .email("⚠️ Invalid email format")
        .required("⚠️ Email is required")
        .matches(/@/, "Email must include @"),
      Phone: Yup.string()
        .required("⚠️ Phone is required")
        .matches(/^\+?\d{10,15}$/, "Enter valid phone number"),
      Message: Yup.string()
        .required("⚠️ Message is required")
        .test(
          "min-lines",
          "Message must be at least 5 lines",
          value => value && value.split("\n").length >= 5
        )
    }),
    onSubmit: (values, { resetForm }) => {
      // Save data in cookies
      const saved = Cookies.get("contactData");
      let contactsArray = [];

      if (saved) {
        const parsed = JSON.parse(saved);
        contactsArray = Array.isArray(parsed) ? parsed : [parsed];
      }

      contactsArray.push(values);
      Cookies.set("contactData", JSON.stringify(contactsArray), { expires: 365 });
      resetForm();
      alert("✅ Thank you! We will get in touch with you soon.");
    }
  });

  const getValidationMessage = (field) => {
    if (formik.touched[field] && formik.errors[field]) {
      return <div className="error-msg">{formik.errors[field]}</div>;
    } else if (formik.touched[field] && !formik.errors[field]) {
      return <div className="success-msg">✅</div>;
    } else return null;
  };

  return (
    <div className="contact-section">
      <h1 className="contact-title">📬 Contact Us 🌿</h1>
      <p className="contact-subtitle">
        Have a question or idea? Reach out to us and we’ll respond soon!
      </p>

      <form onSubmit={formik.handleSubmit} className="contact-form">
        <label>Name:</label>
        <input
          type="text"
          name="Name"
          value={formik.values.Name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="Your Full Name"
        />
        {getValidationMessage("Name")}

        <label>Email:</label>
        <input
          type="email"
          name="Email"
          value={formik.values.Email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="you@example.com"
        />
        {getValidationMessage("Email")}

        <label>Phone:</label>
        <input
          type="text"
          name="Phone"
          value={formik.values.Phone}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="+91 9876543210"
        />
        {getValidationMessage("Phone")}

        <label>Message:</label>
        <textarea
          name="Message"
          value={formik.values.Message}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder="Write your message here..."
        />
        {getValidationMessage("Message")}

        <button type="submit" className="contact-btn">Submit 🌱</button>
      </form>
    </div>
  );
}

export default Contact;
