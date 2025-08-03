// components/TokenSelector.jsx
import React from 'react';

export default function TokenSelector({ tokens, onSelect }) {
  return (
    <div className="absolute mt-2 w-full rounded-xl shadow-lg z-10 bg-[#1C243E]">
      {tokens.map((token) => (
        <div
          key={token.symbol}
          onClick={() => onSelect(token)}
          className="px-4 py-2 hover:bg-[#8CA7E8] cursor-pointer text-white rounded-xl"
        >
          {token.icon} {token.name}
        </div>
      ))}
    </div>
  );
}
