
const form = document.querySelector('form');
console.log(form);
//this use case is worng
// const weight = parseFloat(document.getElementById('weight').value);
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const bmi = weight / (height * height);
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = `Your BMI is ${bmi.toFixed(2)}`;

})