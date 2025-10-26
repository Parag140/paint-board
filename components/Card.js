import React from "react";

const Card = ({ colors, backgroundcolor }) => {
  return (
    <div className="flex justify-center items-center flex-wrap">
      {colors.map((color) => (
        <button
          key={color.name}
          className={`w-12 h-12 m-2 rounded-full shadow-lg flex items-center justify-center text-white font-bold text-xs ${color.value}`}
          onClick={() => backgroundcolor(color.value)}
        >
          {color.name}
        </button>
      ))}
    </div>
  );
};

export default Card;
