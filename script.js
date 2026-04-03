// REGISTER WITH DUPLICATE CHECK
document.getElementById("form")?.addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value.trim();
let age = document.getElementById("age").value;
let blood = document.getElementById("blood").value;
let city = document.getElementById("city").value.trim();
let phone = document.getElementById("phone").value.trim();

let donors = JSON.parse(localStorage.getItem("donors")) || [];

// 🔴 DUPLICATE CHECK (name + phone)
let exists = donors.some(d => 
d.name.toLowerCase() === name.toLowerCase() && d.phone === phone
);

if(exists){
alert("❌ Donor already registered!");
return;
}

let donor = {name, age, blood, city, phone};

donors.push(donor);
localStorage.setItem("donors", JSON.stringify(donors));

alert("✅ Registered Successfully!");
window.location.href = "index.html";
});


// SEARCH
function searchDonor(){

let blood = document.getElementById("searchBlood").value;
let city = document.getElementById("searchCity").value;

let donors = JSON.parse(localStorage.getItem("donors")) || [];

let result = "";

donors.forEach(d => {
if(d.blood === blood && d.city === city){
result += `<p>${d.name} | ${d.blood} | ${d.city} | ${d.phone}</p>`;
}
});

document.getElementById("result").innerHTML = result || "No Donor Found";
}


// ADMIN LOAD
function loadAdminData(){

let donors = JSON.parse(localStorage.getItem("donors")) || [];

let output = "";

donors.forEach((d, index) => {
output += `
<tr>
<td>${d.name}</td>
<td>${d.age}</td>
<td>${d.blood}</td>
<td>${d.city}</td>
<td>${d.phone}</td>
<td><button onclick="deleteDonor(${index})">Delete</button></td>
</tr>
`;
});

let table = document.getElementById("adminData");
if(table){
table.innerHTML = output;
}
}


// DELETE
function deleteDonor(index){

let donors = JSON.parse(localStorage.getItem("donors")) || [];

donors.splice(index, 1);

localStorage.setItem("donors", JSON.stringify(donors));

loadAdminData();
}


// AUTO LOAD
window.onload = function(){
loadAdminData();
};