import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import React from 'react';

function App() {
  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("usd");
  const [toCurrency, setToCurrency] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(fromCurrency);

  const options = Object.keys(currencyInfo)

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[toCurrency]);
  };

  return (
    <>

      <div className="w-full h-screen flex flex-wrap justify-center items-center
       bg-cover bg-no-repeat" 
       style={{ backgroundImage: "url('')" }}
       > 
       <div className="w-full max-w-md mx-auto border border-gray-60 
       rounded-lg p-5 backdrop-blur-sm bg-white/30">
        <form onSubmit={(e) => {
          e.preventDefault();
          convert();
        }}
        >
          <div className="w-full mb-1">
            <InputBox
              label="fromCurrency"
              amount={amount}
              currencyOptions={options}
              selectedCurrency={fromCurrency}
              onCurrencyChange={(currency) => setFromCurrency(currency)}
              onAmountChange={(amount) => setAmount(amount)}
            />
          </div>
          <div className="w-full mb-1">
            <InputBox
              label="toCurrency"
              amount={convertedAmount}
              currencyOptions={options}
              selectedCurrency={toCurrency}
              onCurrencyChange={(currency) => setToCurrency(currency)}
              onAmountChange={(amount) => setConvertedAmount(amount)}
            />
          </div>
          <button type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg
           hover:bg-blue-600 transition-colors duration-300">
          Convert {fromCurrency.toUpperCase()} to {toCurrency.toUpperCase()} 

          </button>
        </form>
       </div>
       </div>
    </>
  );
}

export default App;

