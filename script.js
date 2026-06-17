const convertBtn = document.getElementById("convertBtn");

convertBtn.addEventListener("click", () => {

    let temp = parseFloat(
        document.getElementById("temperature").value
    );

    let unit = document.getElementById("unit").value;

    let resultText =
        document.getElementById("resultText");

    if (isNaN(temp)) {
        resultText.innerHTML =
            "⚠ Please enter a valid number";
        return;
    }

    let celsius, fahrenheit, kelvin;

    if (unit === "celsius") {

        celsius = temp;
        fahrenheit = (temp * 9/5) + 32;
        kelvin = temp + 273.15;

    }

    else if (unit === "fahrenheit") {

        celsius = (temp - 32) * 5/9;
        fahrenheit = temp;
        kelvin = celsius + 273.15;

    }

    else {

        celsius = temp - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
        kelvin = temp;

    }

    resultText.innerHTML = `
        Celsius: ${celsius.toFixed(2)} °C <br>
        Fahrenheit: ${fahrenheit.toFixed(2)} °F <br>
        Kelvin: ${kelvin.toFixed(2)} K
    `;
    copyBtn.style.display = "block";

});
document
.getElementById("temperature")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        convertBtn.click();
    }

});
const copyBtn =
document.getElementById("copyBtn");

copyBtn.addEventListener("click", ()=>{

    navigator.clipboard.writeText(
        resultText.innerText
    );

    copyBtn.innerText = "Copied ✓";

setTimeout(() => {
    copyBtn.innerText = "Copy Result";
}, 2000);
});