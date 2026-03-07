import "./assets/contact.css";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ContactPage = () => {
  const [formValue, setFormValue] = useState({
    fullname: "",
    email: "",
    message: "",
  });

  const [submit, setSubmit] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Contact | Pizza Time";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // simple validation (no external util)
    if (!formValue.fullname || !formValue.email || !formValue.message) {
      alert("All fields required");
      setLoading(false);
      return;
    }

    const messages = JSON.parse(localStorage.getItem("contact_messages") || "[]");

    messages.push({
      ...formValue,
      time: new Date().toISOString(),
    });

    localStorage.setItem("contact_messages", JSON.stringify(messages));

    setSubmit(true);
    setLoading(false);
    setFormValue({ fullname: "", email: "", message: "" });

    window.scrollTo(0, 0);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  return (
    <motion.main className="contact">
      {loading ? (
        <section className="contact-loader">
          <h2>Sending message...</h2>
        </section>
      ) : submit ? (
        <section className="contact__success-msg">
          <h2>Message received! 🍕</h2>
          <Link to="/menu" className="active-button-style">
            Go to menu
          </Link>
        </section>
      ) : (
        <form onSubmit={handleSubmit} className="flex-container flex-column">
          <h2>Send a message</h2>

          <input name="fullname" placeholder="Full Name" value={formValue.fullname} onChange={handleChange} />
          <input name="email" placeholder="Email" value={formValue.email} onChange={handleChange} />
          <textarea name="message" placeholder="Message" value={formValue.message} onChange={handleChange} />

          <button type="submit" className="active-button-style">
            Send
          </button>
        </form>
      )}
    </motion.main>
  );
};

export default ContactPage;
