import React from "react";
import { useState, useEffect } from "react";

function ColorGenerator() {
  const [color, setColor] = useState("#000000");
  const [typeOfColor, setTypeOfColor] = useState("hex");

  function generateRandomColor(length) {
    return Math.floor(Math.random() * length);
  }

  function handleGenerateHexColor() {
    const hexCode = [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
    ];
    let hex = "#";
    for (let i = 0; i < 6; i++) {
      hex += hexCode[generateRandomColor(hexCode.length)];
    }
    console.log(hex);
    setColor(hex);
  }

  function handleGenerateRGBColor() {
    const r = generateRandomColor(256);
    const g = generateRandomColor(256);
    const b = generateRandomColor(256);
    console.log(`rgb${r},${g},${b}`);
    setColor(`rgb(${r},${g},${b})`);
  }

  useEffect(() => {
    typeOfColor==="hex"?handleGenerateHexColor():handleGenerateRGBColor();
  }, [typeOfColor]);

  return (
    <div className="h-screen w-screen" style={{ background: color }}>
      <button
        className="bg-amber-800 text-md px-2 py-1 m-4 rounded-lg"
        onClick={() => setTypeOfColor("rgb")}
      >
        Generate RGB color
      </button>
      <button
        className="bg-amber-800 text-md px-2 py-1 m-4 rounded-lg"
        onClick={() => setTypeOfColor("hex")}
      >
        Generate Hex Color
      </button>
      <button
        className="bg-amber-800 text-md px-2 py-1 m-4 rounded-lg"
        onClick={() =>
          typeOfColor === "hex"
            ? handleGenerateHexColor()
            : handleGenerateRGBColor()
        }
      >
        Generate Random Color
      </button>
      <div className="flex flex-col text-xl items-center justify-center">
        <h3>{typeOfColor == "hex" ? "Hex Color" : "RGB Color"}</h3>
        <h3>{color}</h3>
      </div>
    </div>
  );
}

export default ColorGenerator;
