import "./loginModal.css";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginModal = ({ setIsLoggedIn, setIsLoginModalOpen, setUser, isLoginModalOpen }) => {
  const navigate = useNavigate();
  const modalRef = useRef();

  const [formValue, setFormValue] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // Fake frontend login
  const fakeLogin = (email, password) => {
    if (email === "test@gmail.com" && password === "123456") {
      return {
        success: true,
        user: { email: "test@gmail.com" },
      };
    } else {
      return {
        success: false,
        message: "Invalid email or password",
      };
    }
  };

  const handleChange = (e) => {
    setFormValue({
      ...formValue,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formValue.email || !formValue.password) {
      setError("All fields are required");
      return;
    }

    const response = fakeLogin(formValue.email, formValue.password);

    if (response.success) {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("user", JSON.stringify(response.user));

      setUser(response.user);
      setIsLoggedIn(true);
      setIsLoginModalOpen(false);

      navigate("/menu");
    } else {
      setError(response.message);
    }
  };

  useEffect(() => {
    if (isLoginModalOpen) {
      modalRef.current?.showModal();
    } else {
      modalRef.current?.close();
    }
  }, [isLoginModalOpen]);

  return (
    <dialog className="modal" ref={modalRef}>
      <div className="modal__inner">
        <button onClick={() => setIsLoginModalOpen(false)}>X</button>

        <h2>Login</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formValue.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formValue.password}
            onChange={handleChange}
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </dialog>
  );
};

export default LoginModal;
