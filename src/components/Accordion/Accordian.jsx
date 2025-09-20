import React from "react";
import { useState } from "react";
import { AccordionData } from "../../assets/Accordion";

function Accordian() {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  function handleSingleSelection(getcurrId) {
    setSelected(getcurrId === selected ? null : getcurrId);
  }

  function handleMultiSelection(getcurrId){
    const cpyMultiple = [...multiple]
    const indexOfSelection = cpyMultiple.indexOf(getcurrId)

    if(indexOfSelection == -1) cpyMultiple.push(getcurrId)
    else cpyMultiple.splice(indexOfSelection,1);
    setMultiple(cpyMultiple);
    console.log(cpyMultiple);
  }
  

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-center text-4xl mt-10 mb-10 font-semibold">
        Accordion
      </h1>
      <button onClick={()=> setEnableMultiSelection(!enableMultiSelection)} className="px-4 py-2 mx-auto my-auto bg-[rgb(102,64,0)] text-center text-lg">{enableMultiSelection? <p>Disable MultiSelection</p>:<p>Enable MultiSelection</p>}</button>
      {AccordionData.map((data) => (
        <div className=" text-center bg-[rgb(102,64,0)] w-[500px] mx-auto p-5 cursor-pointer">
          <div className="text-xl flex justify-around" onClick={enableMultiSelection?()=> handleMultiSelection(data.id):() => handleSingleSelection(data.id)}>
            <div className="pb-4" key={data.id}>
              {data.title}
            </div>
            <span className="text-2xl font-bold">+</span>
          </div>
          {enableMultiSelection? multiple.indexOf(data.id)!== -1 && <div>{data.description}</div> : selected === data.id && <div>{data.description}</div>}
        </div>
      ))}
    </div>
  );
}

export default Accordian;
