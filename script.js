function openLeadForm() {

let bill = document.getElementById("bill").value;

if (!bill || bill <= 0) {

alert("Please enter your EB bill");

return;

}

document.getElementById("leadPopup").classList.remove("hidden");

}

function calculateSolar() {

let bill = parseFloat(document.getElementById("bill").value);

let name = document.getElementById("name").value;

let phone = document.getElementById("phone").value;

if (!name || !phone) {

alert("Enter your details");

return;

}

document.getElementById("leadPopup").classList.add("hidden");

let monthlyBill = bill / 2;

let monthlyUnits = monthlyBill / 7;

let solarKW = Math.round(monthlyUnits / 130);

if (solarKW < 1) solarKW = 1;

let systemCost = solarKW * 60000;

let subsidy = 0;

if (solarKW == 1) subsidy = 30000;
else if (solarKW == 2) subsidy = 60000;
else subsidy = 78000;

let investment = systemCost - subsidy;

document.getElementById("resultSection").classList.remove("hidden");

document.getElementById("solarSize").innerText = solarKW + " kW";

document.getElementById("systemCost").innerText = "₹" + systemCost;

document.getElementById("subsidy").innerText = "₹" + subsidy;

document.getElementById("investment").innerText = "₹" + investment;

let yearlySavings = monthlyBill * 12;

drawChart(yearlySavings);

}

function drawChart(yearlySavings) {

let years = [];

let savings = [];

for (let i = 1; i <= 25; i++) {

years.push(i);

savings.push(yearlySavings * i);

}

new Chart(document.getElementById("savingsChart"), {

type: "line",

data: {

labels: years,

datasets: [{

label: "Savings Over 25 Years",

data: savings,

borderColor: "#facc15",

fill: false

}]

}

});

}