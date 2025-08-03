import React from "react";
import "./App.css";
import TokenSwap from "./TokenSwap"; 

function App() {
  return (
    <div className="bg-black min-h-screen min-w-screen flex items-center justify-center">
      <div className="px-10 py-10 text-white bg-[#1C243E] h-auto w-[500px] text-xl rounded-2xl flex flex-col">
        <TokenSwap />
      </div>
    </div>
  );
}

export default App;
