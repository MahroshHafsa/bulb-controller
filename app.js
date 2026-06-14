const bulb = document.getElementById("bulb");

const bulbOn = "./images/to.JPG";  
const bulbOff = "./images/tof.JPG"; 

// default state OFF
bulb.src = bulbOff;

bulb.addEventListener("mouseover", () => {
    bulb.src = bulbOff;
});

bulb.addEventListener("mouseout", () => {
    if(document.body.classList.contains("dark")){
        bulb.src = bulbOn;
    } else {
        bulb.src = bulbOff;
    }
});

function turnOn(){
    bulb.src = bulbOn;
    document.body.classList.add("dark");
}

function turnOff(){
    bulb.src = bulbOff;
    document.body.classList.remove("dark");
}