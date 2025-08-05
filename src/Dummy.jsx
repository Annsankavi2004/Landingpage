import { useEffect, useState } from "react";

function Dummy() {
  const [jsondata, setJson] = useState([]);
  useEffect(() => {
    fetch("https://dummy-json.mock.beeceptor.com/todos")
      .then((response) => response.json())
      .then((data) => setJson(data));
  }, []);

  const handleCheck = () => {
    console.log("Here is :", jsondata);
  };

  return (
    <>
      <div>
        <button onClick={handleCheck}>check now</button>
      </div>
      <br></br>
      <ul>
        {jsondata.map((ann) => (
          <li>{ann.id}{"-"}{ann.title}</li>
        ))}
      </ul>
    </>
  );
}
export default Dummy;
