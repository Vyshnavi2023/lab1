function changeHeading(){
    document.getElementById("main").innerText = "Heading Updated Successfully!";
}

function addPara(){
    document.getElementById("para").innerText += " + New Data Added!";
}

function clearPara(){
    document.getElementById("para").innerText = "Content Cleared!";
}

function styleHeading(){
    let h = document.getElementById("heading");
    h.style.color = "red";
    h.style.backgroundColor = "yellow";
}

let toggle = false;
function toggleBtn(){
    let btn = document.querySelector("button:nth-child(6)");

    if(!toggle){
        btn.style.backgroundColor = "black";
        btn.style.color = "white";
        toggle = true;
    } else {
        btn.style.backgroundColor = "lightblue";
        btn.style.color = "black";
        toggle = false;
    }
}

function bigText(){
    document.getElementById("heading").style.fontSize = "45px";
}

let flag = true;
function switchText(){
    let t = document.getElementById("heading");

    if(flag){
        t.style.fontSize = "20px";
        flag = false;
    } else {
        t.style.fontSize = "35px";
        flag = true;
    }
}

function clickMsg(){
    document.getElementById("hover").innerText = "Button Click Event Triggered!";
}

function hoverOn(){
    document.getElementById("box").style.backgroundColor = "orange";
}

function hoverOff(){
    document.getElementById("box").style.backgroundColor = "lightblue";
}

function submitForm(e){
    e.preventDefault();
    document.getElementById("output").innerText = "Form Submitted Successfully ✅";
}

function validate(e){
    e.preventDefault();

    let n = document.getElementById("name").value;
    let em = document.getElementById("email").value;

    if(n === "" || em === ""){
        alert("⚠ Please fill all fields!");
    } else {
        alert("✅ Data submitted successfully!");
    }
}

function printPage(){
    window.print();
}