import React from "react";
import Greeting from "./Greeting";
import Message from "./Message";
import Button from "./Button";

function App() {
    const handleClick = () => {
    console.log("Кнопку натиснуто!");
    alert("Кнопку натиснуто!"); 
  };

  return (
    <div>
      <Greeting name="Іван" />
      <Message text="це React" />
      <Button onClick={handleClick} />
    </div>
  );
}

export default App;
