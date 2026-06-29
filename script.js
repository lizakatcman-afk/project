const toppingNames = ["גבינה", "פטריות", "זיתים", "בצל", "פלפל"];

function init() {
    document.getElementById("sendBtn").style.opacity = "0.5";
    document.getElementById("sizeSmall").style.display = "none";
    document.getElementById("sizeMedium").style.display = "none";
    document.getElementById("sizeLarge").style.display = "none";
    for (let i = 0; i < toppingNames.length; i++) {
        document.getElementById("topImg" + i).style.opacity = "0.5";
    }
}

function chooseSize(id) {
    document.getElementById("sizeSmall").style.display = "none";
    document.getElementById("sizeMedium").style.display = "none";
    document.getElementById("sizeLarge").style.display = "none";
    document.getElementById(id).style.display = "inline-block";
    checkReady();
}

function toggleTopping(i) {
    if (document.getElementById("top" + i).checked) {
        document.getElementById("topImg" + i).style.opacity = "1";
    } else {
        document.getElementById("topImg" + i).style.opacity = "0.5";
    }
}

function isSizeChosen() {
    let radios = document.getElementsByName("size");
    let chosen = false;
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            chosen = true;
        }
    }
    return chosen;
}

function checkReady() {
    let name = document.getElementById("fullName").value;
    if (name != "" && isSizeChosen()) {
        document.getElementById("sendBtn").disabled = false;
        document.getElementById("sendBtn").style.opacity = "1";
    } else {
        document.getElementById("sendBtn").disabled = true;
        document.getElementById("sendBtn").style.opacity = "0.5";
    }
}

function sendOrder() {
    let name = document.getElementById("fullName").value;
    let radios = document.getElementsByName("size");
    let size = "";
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            size = radios[i].value;
        }
    }
    let toppings = "";
    for (let i = 0; i < toppingNames.length; i++) {
        if (document.getElementById("top" + i).checked) {
            toppings = toppings + toppingNames[i] + ", ";
        }
    }
    if (toppings === "") {
        toppings = "ללא תוספות";
    } else {
        toppings = toppings.substring(0, toppings.length - 2);
    }
    let notes = document.getElementById("notes").value;
    if (notes === "") {
        notes = "אין";
    }
    document.getElementById("summary").innerHTML =
        "שלום, " + name + "!<br>" +
        "גודל הפיצה: " + size + "<br>" +
        "תוספות: " + toppings + "<br>" +
        "הערות: " + notes;
    document.getElementById("summaryBox").style.display = "block";
}
