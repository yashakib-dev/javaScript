//BMI Calculator
let w = 115;
let h = 1.71;

let bmi = w / (h * h);

if(bmi < 18.5){
    console.log("You are under weight.");
}
else if(bmi >= 18.5 && bmi <= 24.9){
    console.log("You are normal.");

}
else if(bmi >= 25 && bmi <= 29.9){
    console.log("You are overweight.");
}
else{
    console.log("Obese.");
}
