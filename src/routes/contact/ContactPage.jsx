import "./assets/contact.css";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import validateForm from "../../utils/validate-form";
import ResetLocation from "../../utils/ResetLocation";
import { slideInLeft } from "../../utils/animations";

const ContactPage = () => {
  const [formValue, setFormValue] = useState({
    fullname: "",
    email: "",
    message: "",
  });

  const [submit, setSubmit] = useState(false);
  const [formError, setFormError] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = validateForm("contact");

  useEffect(() => {
    document.title = "Contact | Pizza Time";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const errors = validate(formValue);
    setFormError(errors);

    if (Object.keys(errors).length > 0) {
      setLoading(false);
      setSubmit(false);
      return;
    }

    // store message locally
    const messages = JSON.parse(localStorage.getItem("contact_messages") || "[]");
    messages.push({
      ...formValue,
      time: new Date().toISOString(),
    });
    localStorage.setItem("contact_messages", JSON.stringify(messages));

    setSubmit(true);
    setLoading(false);
    setFormValue({ fullname: "", email: "", message: "" });
    ResetLocation();
  };

  const handleValidation = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  return (
    <motion.main
      className="contact"
      initial={slideInLeft.initial}
      whileInView={slideInLeft.whileInView}
      exit={slideInLeft.exit}
      transition={slideInLeft.transition}
    >
      {loading ? (
        <section className="contact-loader">
          <h2>Almost there...</h2>
        </section>
      ) : submit && Object.keys(formError).length === 0 ? (
        <section className="contact__success-msg">
          <h2>We received your message! 🍕</h2>
          <Link className="active-button-style" to="/menu">
            Go to menu
          </Link>
        </section>
      ) : (
        <form onSubmit={handleSubmit} className="flex-container flex-column">
          <h2>Send a message</h2>

          <input
            name="fullname"
            placeholder="Full Name"
            value={formValue.fullname}
            onChange={handleValidation}
          />
          <span className="input-validation-error">{formError.fullname}</span>

          <input
            name="email"
            placeholder="Email"
            value={formValue.email}
            onChange={handleValidation}
          />
          <span className="input-validation-error">{formError.email}</span>

          <textarea
            name="message"
            placeholder="Message"
            value={formValue.message}
            onChange={handleValidation}
          />
          <span className="input-validation-error">{formError.message}</span>

          <button type="submit" className="active-button-style">
            Send
          </button>
        </form>
      )}
    </motion.main>
  );
};

export default ContactPage;
