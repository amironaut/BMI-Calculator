document.getElementById('bmi-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value) / 100;
    
    const bmi = weight / (height * height);
    const category = getCategory(bmi);
    
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = `Your BMI: ${bmi.toFixed(1)} - ${category}`;
    resultDiv.className = 'result ' + category.toLowerCase().replace(' ', '');
    resultDiv.classList.remove('hidden');
});

function getCategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
}
