// Sahifa ochilganda so'rovlar chiqadi
let ism = prompt("Ismingizni kiriting:");
let familiya = prompt("Familiyangizni kiriting:");
let yosh = prompt("Yoshingizni kiriting:");
let id = prompt("ID kiriting:");
let joy = prompt("Joy nomini kiriting (Toshkent, Samarqand yoki Buxoro):");
let moshina = prompt("San nima moshina haydagansan");
let sann = prompt("San qaysi davlatga eng ko'p borgansan");
let novidbuk = prompt("Sani novidbukingni ismi nima")



// Ma'lumotlarni ekranga chiqaramiz
document.getElementById("ism").innerText = ism;
document.getElementById("familiya").innerText = familiya;
document.getElementById("yosh").innerText = yosh;
document.getElementById("id").innerText = id;
document.getElementById("joy").innerText = joy;
document.getElementById("moshina").innerText = moshina;
document.getElementById("sann").innerText = sann;
document.getElementById("novidbuk").innerText = novidbuk;



let rasmElementi = document.getElementById("rasm");

// Qaysi joy yozilganiga qarab rasm qo'yamiz
if (joy === "Toshkent") {
    rasmElementi.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400";
} else if (joy === "Samarqand") {
    rasmElementi.src = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400";
} else if (joy === "Buxoro") {
    rasmElementi.src = "https://images.unsplash.com/photo-1528127269322-539801943592?w=400";
} else {
    rasmElementi.alt = "Bunday joy topilmadi yoki xato yozildi.";
}