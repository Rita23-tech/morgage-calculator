import { useState } from 'react'
import './App.css'

function App() {
  const [purchasePrice, setPurchasePrice] = useState(0)
  const [downPayment, setDownPayment] = useState(0)
  const [loanTerm, setLoanTerm] = useState(0)
  const [interestRate, setInterestRate] = useState(0)

  const loanAmount = purchasePrice - downPayment  
  {/* calculates loan amount by minusing down payment from purchase price. This is done AUTOMATICALLY */}

  const monthlyRate = (interestRate / 100) / 12
  {/*turns/calculate the yearly rate into monthly rates by dividing the interest rates by 12*/}

  const numberOfPayments = loanTerm * 12
  {/*calculates the number of payments by multiplying the loan term by 12.
    loan term refers to the amount of time you have to repay the loan, but in years.
    so we multiply by 12 to get that amount of time in MONTHS*/}

  let monthlyPayment = 0

  if (monthlyRate > 0 && numberOfPayments > 0) {
    monthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
      {/*calculates the monthly payment using the formula M = P[r(1+r)^n / ((1+r)^n − 1)]
        math.pow refers to a js function used to raise a number to a power
        this one "if (monthlyRate > 0 && numberOfPayments > 0)" 
        ensures that no calculation is done until user inputs real values*/}
  }

  return (
    <div className="app">
      <h1>Mortgage Calculator</h1>

      <label htmlFor="purchasePrice">Purchase Price</label>
      <input
        type="number"
        id="purchasePrice"
        value={purchasePrice}
        onChange={(e) => setPurchasePrice(Number(e.target.value))}
      />

      <label htmlFor="downPayment">Down Payment</label>
      <input
        type="number"
        id="downPayment"
        value={downPayment}
        onChange={(e) => setDownPayment(Number(e.target.value))}
      />

      <label htmlFor="loanTerm">Loan Term (years)</label> 

      <input
        type="number"
        id="loanTerm"
        value={loanTerm}
        onChange={(e) => setLoanTerm(Number(e.target.value))}
      />
      <br/>
      <label htmlFor="interestRate">Interest Rate (%)</label>
      <input
        type="number"
        id="interestRate"
        step="0.1"
        value={interestRate}
        onChange={(e) => setInterestRate(Number(e.target.value))}
      />

    {/*Loan Amount = Purchase Price - Down Payment
    Monthly Interest Rate = Interest Rate / 12 / 100
    Number of Payments = Loan Term * 12
    Monthly Payment = (Loan Amount * Monthly Interest Rate) / (1 - (1 + Monthly Interest Rate)^(-Number of Payments))
    Monthly Payment (M) = the formula you gave: M = P[r(1+r)^n / ((1+r)^n − 1)]
    r = (interestRate / 100) / 12
    n = loanTerm * 12 */}

      <p>You entered {purchasePrice}</p>      
      <p>You entered {downPayment}</p>
      <p>You entered {loanTerm} years</p>
      <p>You entered {interestRate}%</p>

      <h2>Results</h2>
      <p>Loan Amount: {loanAmount}</p>
      <p>Estimated Monthly Payment: {monthlyPayment.toFixed(2)}</p>
      {/*toFixed(2) rounds the monthly payments to 2dp since money cant have eg 40.87536453*/}
    </div>

  )
}

export default App 