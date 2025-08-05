import { useState } from "react";

function Count() {
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState(10);
  const [age, setAge] = useState("");
  const handleSubmit = () => {
    alert(`current email : ${email}`);
  };
  const handleChange = (event) => {
    setEmail(event.target.value);
  };
  const handlePress = () => {
    alert(` your Age is : ${age}`);
  };
  const handleClick = (event) => {
    setAge(event.target.value);
  };

  return (
    <>
      <h1>Count={number}</h1>
      <button onClick={() => setNumber(number + 20)}>increase</button>
      <br></br>
      <input
        type="email"
        placeholder="enter your email"
        value={email}
        onChange={handleChange}
      ></input>
      <button onClick={handleSubmit}>press</button>
      <hr></hr>
      <input
        type="age"
        placeholder="Enter your age"
        value={age}
        onChange={handleClick}
      ></input>
      <button onClick={handlePress}>HERE</button>
      <div>
        {
          number >50?<h1>number is greaterthan 50</h1>:<h1>number is lessthan 50 </h1>
        }
      </div>
      
    </>
  );
}
export default Count;
