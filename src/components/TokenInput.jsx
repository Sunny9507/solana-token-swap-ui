// components/TokenInput.jsx
import React, { useState } from 'react';
import TokenSelector from './TokenSelector';

const tokens = [
  { symbol: 'SOL', name: 'Solana', icon: '◎' },
  { symbol: 'USDT', name: 'Tether USD', icon: '₮' },
  { symbol: 'USDC', name: 'USD Coin', icon: '$' },
  { symbol: 'BTC', name: 'Bitcoin', icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', icon: 'Ξ' },
];

export default function TokenInput({ token, amount, onAmountChange, onTokenChange }) {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSelect = (selectedToken) => {
    onTokenChange(selectedToken);
    setShowDropdown(false); // shrink on selection
  };

  return (
    <div className="relative rounded-xl border border-gray-700 bg-[#1C243E] px-4 py-3 flex justify-between items-center">
      <input
        type="number"
        value={amount}
        onChange={(e) => onAmountChange(e.target.value)}
        placeholder="0.0"
        className="bg-transparent text-white text-lg outline-none w-full"
      />
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="ml-2 px-4 py-1 bg-[#8CA7E8] text-black rounded-lg font-semibold cursor-pointer"
        >
          {token.icon} {token.symbol}
        </button>
        {showDropdown && (
          <TokenSelector tokens={tokens} onSelect={handleSelect} />
        )}
      </div>
    </div>
  );
}
