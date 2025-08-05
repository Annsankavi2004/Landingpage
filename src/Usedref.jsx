import { useRef } from "react";

function Ref() {
  const inputRef0 = useRef(null);
  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);

  const handleClick = () => {
    const refArray = [inputRef0, inputRef1, inputRef2];
    for (let i of refArray) {
      const xyz = i.current.value.trim();
      if (xyz === "") {
        alert("Please fill all fields.");
        i.current.focus();
        return;
      }
    }
  };

  return (
    <>
    
    <div
  className="d-flex justify-content-center align-items-center vh-100"
  style={{ backgroundColor: "bg-dark" }}
>
      <div className="border border-primary rounded p-5 bg-white shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-4"> Ann's Login Page</h3>

      <div >
        <input ref={inputRef0}
        type="email"
          className="form-control mb-3" 
          placeholder="Enter your email"></input>
        

        <input ref={inputRef1}
        type="tel"
          className="form-control mb-3" 
          placeholder="Enter your mobile"></input>

        <input ref={inputRef2}
        type="password"
          className="form-control mb-4"
           placeholder="Enter your password"></input>
        <br></br>

        <button className="btn btn-success w-100" onClick={handleClick}>
          Click me to go there
        </button>
      </div>
      </div>
    </div>
    </>
  );
}
export default Ref;
