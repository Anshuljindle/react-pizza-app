import { useEffect, useState } from "react";
import validateForm from "../../utils/validate-form";
import { motion } from "framer-motion";
import ResetLocation from "../../utils/ResetLocation";
import "./assets/register.css";
import { slideInLeft } from "../../utils/animations";
import { Link } from "react-router-dom";

const initialFormValue = {
  email: "",
  password: "",
  repeatPassword: "",
  fullname: "",
  address: "",
  number: "",
};

const RegistrationPage = ({ activateLoginModal }) => {
  const [formValue, setFormValue] = useState(initialFormValue);
  const [formError, setFormError] = useState({});
  const [submit, setSubmit] = useState(false);
  const [registrationFail, setRegistrationFail] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Registration | Pizza Time";
  }, []);

  const validate = validateForm("registration");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    ResetLocation();

    const errors = validate(formValue);
    setFormError(errors);

    if (Object.keys(errors).length > 0) {
      setLoading(false);
      return;
    }

    // ✅ LOCAL STORAGE REGISTER LOGIC
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const exists = users.find(
      (u) => u.email === formValue.email.toLowerCase()
    );

    if (exists) {
      setRegistrationFail(true);
      setLoading(false);
      return;
    }

    const newUser = {
      email: formValue.email.toLowerCase(),
      password: formValue.password,
      fullname: formValue.fullname,
      address: formValue.address,
      number: formValue.number,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setRegistrationFail(false);
    setSubmit(true);
    setFormValue(initialFormValue);
    setLoading(false);
  };

  const updateForm = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  return (
    <motion.main
      className="register"
      initial={slideInLeft.initial}
      whileInView={slideInLeft.whileInView}
      exit={slideInLeft.exit}
      transition={slideInLeft.transition}
    >
      <h2>{submit ? "Success!" : "Registration"}</h2>

      {loading ? (
        <div className="loader">
          <p>Processing...</p>
        </div>
      ) : submit ? (
        <section className="register__success">
          <p>Registration successful! Now login.</p>
          <button
            className="passive-button-style txt-white"
            onClick={() => {
              activateLoginModal();
              setSubmit(false);
            }}
          >
            Log in
          </button>
        </section>
      ) : (
        <form className="register__form" onSubmit={handleSubmit}>
          {registrationFail && (
            <p className="register__error">
              Email already registered!
            </p>
          )}

          <label className="register__form__field">
            Full name
            <input
              name="fullname"
              value={formValue.fullname}
              onChange={updateForm}
            />
          </label>
          <span className="register__error">{formError.fullname}</span>

          <label className="register__form__field">
            Email
            <input
              name="email"
              value={formValue.email}
              onChange={updateForm}
            />
          </label>
          <span className="register__error">{formError.email}</span>

          <label className="register__form__field">
            Password
            <input
              type="password"
              name="password"
              value={formValue.password}
              onChange={updateForm}
            />
          </label>
          <span className="register__error">{formError.password}</span>

          <label className="register__form__field">
            Repeat Password
            <input
              type="password"
              name="repeatPassword"
              value={formValue.repeatPassword}
              onChange={updateForm}
            />
          </label>
          <span className="register__error">{formError.repeatPassword}</span>

          <label className="register__form__field">
            Address
            <input
              name="address"
              value={formValue.address}
              onChange={updateForm}
            />
          </label>

          <label className="register__form__field">
            Phone
            <input
              name="number"
              value={formValue.number}
              onChange={updateForm}
            />
          </label>

          <p className="terms-warning">
            By clicking Sign Up you agree to{" "}
            <Link to="/terms">Terms</Link> and{" "}
            <Link to="/privacy">Privacy</Link>
          </p>

          <button className="register__submit" type="submit">
            Sign up
          </button>
        </form>
      )}
    </motion.main>
  );
};

export default RegistrationPage;
