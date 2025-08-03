import React, { useState } from "react";
import TokenInput from "./components/TokenInput";
import PercentageButtons from "./components/PercentageButtons";

const tokens = [
  { symbol: "SOL", name: "Solana", icon: "◎" },
  { symbol: "USDC", name: "USD Coin", icon: "$" },
  { symbol: "ETH", name: "Ethereum", icon: "Ξ" },
];

export default function TokenSwap() {
  const [fromToken, setFromToken] = useState(tokens[1]); // Default: USDC
  const [toToken, setToToken] = useState(tokens[2]);     // Default: ETH
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [percentageShrink, setPercentageShrink] = useState(false);

  const handleTokenChange = (type, selectedToken) => {
    if (type === "from") {
      setFromToken(selectedToken);
    } else {
      setToToken(selectedToken);
    }
    setPercentageShrink(true); // Shrink % buttons when token is selected
  };

  const handlePercentageClick = (percent) => {
    const calculated = 100 * (percent / 100); // Replace with actual logic
    setFromAmount(calculated.toFixed(2));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-[#1C243E] p-6 rounded-2xl w-[450px]">
        <div>
          <div className="text-white mb-2">From</div>
          <PercentageButtons
            onClick={handlePercentageClick}
            shrink={percentageShrink}
          />
          <TokenInput
            token={fromToken}
            amount={fromAmount}
            onAmountChange={setFromAmount}
            onTokenChange={(t) => handleTokenChange("from", t)}
            tokens={tokens}
          />
        </div>

        <div className="flex justify-center my-4">
          <button className="text-black bg-[#8CA7E8] rounded-lg px-3 py-1 text-xl">
            ↓
          </button>
        </div>

        <div>
          <div className="text-white mb-2">To</div>
          <TokenInput
            token={toToken}
            amount={toAmount}
            onAmountChange={setToAmount}
            onTokenChange={(t) => handleTokenChange("to", t)}
            tokens={tokens}
          />
        </div>

        <button className="mt-6 w-full py-3 bg-white text-black font-semibold rounded-xl">
          Connect Wallet
        </button>
      </div>
    </div>
  );
}
