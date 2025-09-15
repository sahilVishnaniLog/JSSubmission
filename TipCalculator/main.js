function calculateTip(){

    const amount = parseFloat(document.getElementById('amount').value); 
    const tipPercent= parseFloat(document.getElementById('tipPercent').value); 
    if(isNaN(amount)||isNaN(tipPercent)) {
        alert ("Invalid input") ; 
        return ; 
    }
    var tipAmount = amount*(tipPercent/100) ; 
    var finalAmount = amount + tipAmount; 
    console.log(finalAmount) ; 
    document.getElementById("tipAmount").innerText = `Tip Amount: ${tipAmount.toFixed(2)} INR`; 
    document.getElementById("finalAmount").innerText = `Total Amount: ${finalAmount.toFixed(2)} INR`; 
}