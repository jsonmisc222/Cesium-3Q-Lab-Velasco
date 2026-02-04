const PI = 3.1415;
const e = 2.7183;
const r = 0.000084611;

function calculateRateGr() {

    let popU = parseFloat(document.getElementById("input-initialpopu").value);
    let timE = parseFloat(document.getElementById("input-time").value);
    let finalCalcu = (popU)*(e**(r*timE));
    
    let output = `The rate of growth is ${finalCalcu}`;
    document.getElementById("result-RateGr").innerText = output;
}
