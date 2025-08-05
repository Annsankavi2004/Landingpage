import { useRef, useState } from "react";

function New() {
  const inputRef0 = useRef(null);
  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [submit, setSubmit] = useState(false);

  const handleClick = () => {
    const refArray = [inputRef0, inputRef1, inputRef2];
    const values = [name, mobile, password];

    for (let i = 0; i < values.length; i++) {
      if (values[i].trim() === "") {
        alert("Please fill all fields.");
        refArray[i].current.focus();
        return;
      }
    }

    if (name === "Ann" && password === "123") {
      setSubmit(true);
    } else {
      setSubmit(false);
      alert("Invalid credentials.");
      setName("");
      setMobile("");
      setPassword("");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="border border-primary rounded p-5 bg-white shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-4">Ann's Login Page</h3>

        <input
          ref={inputRef0}
          type="email"
          className="form-control mb-3"
          placeholder="Enter your email"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          ref={inputRef1}
          type="tel"
          className="form-control mb-3"
          placeholder="Enter your mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <input
          ref={inputRef2}
          type="password"
          className="form-control mb-4"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bztn btn-success w-100" onClick={handleClick}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default New;
