import React , {useState, useRef} from "react";

const Demo1 = () => {
  const [count1, setCount1] = useState(0);
  const count2 = useRef(0);

  const handleStateClick = () => {
    setCount1(count1 + 1);
  };
  const handleRefClick = () => {
    count2.current = count2.current + 1;
    console.log("Ref count: ",count2.current);
  };

  return (
    <>
      <button type="button" onClick={handleStateClick}> useState increment</button> <br />

        <span>state Count: {count1}</span> <br />


      <button type="button" onClick= {handleRefClick}>useRef increment</button> <br />
        <span>ref Count: {count2.current}</span> <br />
    </>
  );
};

export default Demo1;
