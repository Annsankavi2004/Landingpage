import { useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function LoginForm() {
  const emailRef = useRef(null);
  const mobileRef = useRef(null);
  const passwordRef = useRef(null);

  const handleClick = () => {
    const inputs = [emailRef, mobileRef, passwordRef];
    for (let ref of inputs) {
      if (ref.current.value.trim() === "") {
        alert("Please fill all fields.");
        ref.current.focus();
        return;
      }
    }

    // Example: send login data
    const data = {
      email: emailRef.current.value,
      mobile: mobileRef.current.value,
      password: passwordRef.current.value,
    };

    console.log("Form submitted!", data);
    alert("Logged in successfully!");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="border border-primary rounded p-5 bg-white shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-4">Login</h3>

        <input
          ref={emailRef}
          type="email"
          className="form-control mb-3"
          placeholder="Enter your email"
        />
        <input
          ref={mobileRef}
          type="tel"
          className="form-control mb-3"
          placeholder="Enter your mobile"
        />
        <input
          ref={passwordRef}
          type="password"
          className="form-control mb-4"
          placeholder="Enter your password"
        />
        <button className="btn btn-success w-100" onClick={handleClick}>
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginForm;
