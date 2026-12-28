
function calculateBMI() {

    let weightInput = prompt("Enter your weight in kg:");
    let heightInput = prompt("Enter your height in cm:");

    let weight = parseFloat(weightInput);
    let heightcm = parseFloat(heightInput);

    // Convert height from cm to meters
    let height = heightcm / 100;

    // Calculate BMI
    let bmi = weight / (height * height);

    // Display result
    document.getElementById("result").innerHTML =
        "Your BMI is: " + bmi.toFixed(2);
}
