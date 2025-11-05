const form = document.querySelector('form');

form.addEventListener('submit',function(e){
    e.preventDefault();
    const height = parseFloat(document.querySelector('#height').value);
    const weight = parseFloat(document.querySelector('#weight').value);
    const result = document.querySelector('#result');
    const remarks = document.querySelector('#remarks');

    if(height === '' || height <= 0 || isNaN(height)){
        result.innerHTML = 'Please provide a valid height in numbers';
    } else if (weight === '' || weight <= 0 || isNaN(weight)){
        result.innerHTML = 'Please provide a valid weight in numbers';
    } else {
        const bmi = weight / ((height * height) / 10000);
        result.innerHTML = `Your BMI is ${bmi.toFixed(2)}`;
        if(bmi < 18.5){
            remarks.innerHTML = 'Remarks: You are underweight';
        } else if (bmi >= 18.5 && bmi < 24.9){
            remarks.innerHTML = 'Remarks: You have a normal weight';
        } else if (bmi >= 25 && bmi < 29.9){
            remarks.innerHTML = 'Remarks: You are overweight';
        } else {
            remarks.innerHTML = 'Remarks: You are obese';
        }
    }
});