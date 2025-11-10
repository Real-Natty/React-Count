import Buttons from "./Buttons";
import { useEffect, useState } from "react";
import Save from "./Save";

const Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Hello bro");
    const itemCount = window.localStorage.getItem("item-count");
    setCount(Number(itemCount));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center mt-10">
      <Save count={count} />
      <h1 className="text-4xl font-bold mb-4">{count}</h1>
      <Buttons count={count} setCount={setCount} />
    </div>
  );
};

export default Counter;
