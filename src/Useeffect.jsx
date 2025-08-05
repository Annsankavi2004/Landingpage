import { useEffect, useState } from "react";

function Useeffect() {
  const [name, serName] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      alert("what about treat?");
    }, 20000);

    return () => clearInterval(timer);
  }, [name]);

  const handleClick = () => {
    serName(true);
  };

  return (
    <>
      <div>
        <h1>Happy Birthday </h1>
        <button onClick={handleClick}>Thank you</button>
      </div>
    </>
  );
}
export default Useeffect;
