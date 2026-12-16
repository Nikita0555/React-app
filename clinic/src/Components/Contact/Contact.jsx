import React, { useState } from 'react';
import './Contact.css';
import axios from 'axios';

function Contact() {
  const [value, setValue] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await axios.post(
        "https://react-app-dege.onrender.com/submit",
        value
      );
      console.log(response.data);
      setStatus({ type: "success", text: "Your form is submitted" });
      setValue({
        name: "",
        email: "",
        address: "",
        city: "",
        state: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        text: "Could not send message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="main d-flex justify-content-center align-items-center">
      <div className="card-contact px-3 py-2">
        <h1>Contact Form</h1>
        <hr />

        {status.type === "success" ? (
          <div className="form-success-message" role="status" aria-live="polite">
            <p>{status.text}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="cont-form d-flex flex-column">
              <div className="field-group">
                <h5>Enter your name</h5>
                <input
                  type="text"
                  placeholder="Enter your name"
                  name="name"
                  onChange={handleChange}
                  value={value.name}
                  required
                />
              </div>

              <div className="field-group">
                <h5>Enter your e-mail</h5>
                <input
                  type="email"
                  placeholder="Enter your e-mail"
                  name="email"
                  onChange={handleChange}
                  value={value.email}
                  required
                />
              </div>

              <div className="field-group">
                <h5>Address</h5>
                <input
                  type="text"
                  placeholder="Enter your address"
                  name="address"
                  onChange={handleChange}
                  value={value.address}
                />
              </div>

              <div className="imp-data">
                <div className="field-group">
                  <h5>City</h5>
                  <input
                    className="imp-input"
                    type="text"
                    placeholder="Enter your city"
                    name="city"
                    onChange={handleChange}
                    value={value.city}
                  />
                </div>

                <div className="field-group">
                  <h5>State</h5>
                  <input
                    className="imp-input"
                    type="text"
                    placeholder="Enter your state"
                    name="state"
                    onChange={handleChange}
                    value={value.state}
                  />
                </div>
              </div>

              <div className="field-group">
                <h5>Message</h5>
                <textarea
                  placeholder="Enter your message"
                  name="message"
                  rows="4"
                  onChange={handleChange}
                  value={value.message}
                  required
                />
              </div>

              {status.type === "error" && status.text && (
                <p className="form-status error" role="alert">
                  {status.text}
                </p>
              )}

              <div className="submit-wrap">
                <button
                  type="submit"
                  className="btn btn-danger submit-btn"
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

export default Contact;