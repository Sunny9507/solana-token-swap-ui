import React from 'react';

const percentages = [25, 50, 100];

export default function PercentageButtons({ onClick }) {
  return (
    <div className="flex space-x-1">
      {percentages.map((p) => (
        <button
          key={p}
          className="text-xs px-2 py-1 bg-[#8CA7E8] text-black rounded-md hover:bg-[#7B94D1] transition-colors"
          onClick={() => onClick(p)}
        >
          {p}%
        </button>
      ))}
    </div>
  );
}