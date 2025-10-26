import React, { useState } from "react";
import Card from "./components/Card";

const App = () => {
  const colors = [
    { name: "Red", value: "bg-red-500" },
    { name: "Green", value: "bg-green-500" },
    { name: "Blue", value: "bg-blue-500" },
    { name: "Yellow", value: "bg-yellow-500" },
    { name: "Purple", value: "bg-purple-500" },
  ];

  const [bgColor, setBgColor] = useState("bg-black");

  return (
    <div className={`bg-black flex items-end justify-center h-screen transition-all duration-300 ${bgColor}`}>
      <div
        className={`w-80 h-32 rounded-md flex items-center justify-center mb-10 bg-white`}
      >
        <Card colors={colors} backgroundcolor={setBgColor} />
      </div>
    </div>
  );
};

export default App;
