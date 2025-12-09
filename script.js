function calculateLoan() {
  const amountEl = document.getElementById('loan-amount');
  const rateEl = document.getElementById('interest-rate');
  const yearsEl = document.getElementById('loan-years');
  const resultEl = document.getElementById('loan-result');

  // If this page has no calculator, do nothing
  if (!amountEl || !rateEl || !yearsEl || !resultEl) {
    return;
  }

  const amount = parseFloat(amountEl.value);
  const annualRate = parseFloat(rateEl.value);
  const years = parseFloat(yearsEl.value);

  if (!amount || !annualRate || !years) {
    resultEl.textContent = "Please enter loan amount, interest rate and term.";
    return;
  }

  const monthlyRate = annualRate / 100 / 12;
  const n = years * 12;

  const monthlyPayment =
    (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n));

  resultEl.textContent =
    "Estimated monthly repayment: K" + monthlyPayment.toFixed(2);
}
