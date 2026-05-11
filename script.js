document.getElementById('calculate').addEventListener('click', function() {
    // 1. Get input values
    const bill = parseFloat(document.getElementById('bill').value);
    const tipPercent = parseFloat(document.getElementById('service').value);
    const people = parseInt(document.getElementById('people').value);

    // 2. Simple Validation
    if (isNaN(bill) || bill <= 0) {
        alert("Please enter a valid bill amount.");
        return;
    }

    // 3. Perform Calculations
    const totalTip = bill * tipPercent;
    const totalBill = bill + totalTip;
    const perPerson = totalBill / people;

    // 4. Display Results
    document.getElementById('tip-amount').textContent = `$${totalTip.toFixed(2)}`;
    document.getElementById('total-amount').textContent = `$${perPerson.toFixed(2)}`;
    
    // Show the results div
    document.getElementById('results').classList.remove('hidden');
});