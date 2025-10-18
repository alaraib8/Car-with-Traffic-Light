// // alert("hello bay")
// let redLight = document.querySelector("#redLight");
// let car = document.querySelector("#car");

// setTimeout(() =>{
//     startAnimation();
// }, 2000)

// let startAnimation =()=>
// {
//     redLight.getElementsByClassName.display = "none";
//     let startkeyframes = {"left":"2vw"};
//     let endkeyframes = {"left":"100vw"};
//     let options=
//     {
//         duration: 3000,
//         easing: "cubic-bazier(0.5,0,0.75,0)"
//     };
//     car.animate([startkeyframes, endkeyframes],options);
// };




var car = document.getElementById('car');
var wheels = document.querySelectorAll('.wheel');
var startBtn = document.getElementById('startBtn');
var stopBtn = document.getElementById('stopBtn');

var redLight = document.querySelector('.red');
var yellowLight = document.querySelector('.yellow');
var greenLight = document.querySelector('.green');

var position = 0;
var animation = null;
var currentLight = 'red';

function moveCar() {
    position += 5;
    if (position > window.innerWidth) {
        position = -250;
    }
    car.style.left = position + 'px';
}

function startCar() {
    if (!animation && currentLight === 'green') {
        animation = setInterval(moveCar, 50);
        wheels.forEach(w => w.style.animation = 'rotateWheel 0.3s linear infinite');
    }
}

function stopCar() {
    clearInterval(animation);
    animation = null;
    wheels.forEach(w => w.style.animation = 'none');
}

startBtn.addEventListener('click', startCar);
stopBtn.addEventListener('click', stopCar);

function changeLight() {
    redLight.classList.remove('active');
    yellowLight.classList.remove('active');
    greenLight.classList.remove('active');

    if (currentLight === 'red') {
        yellowLight.classList.add('active');
        currentLight = 'yellow';
        startBtn.disabled = true;
        setTimeout(changeLight, 2000);
    }
    else if (currentLight === 'yellow') {
        greenLight.classList.add('active');
        currentLight = 'green';
        startBtn.disabled = false;
        setTimeout(changeLight, 5000);
    }
    else if (currentLight === 'green') {
        redLight.classList.add('active');
        currentLight = 'red';
        startBtn.disabled = true;
        // ❌ Removed automatic stopCar() — car keeps going if already moving
        setTimeout(changeLight, 5000);
    }
}

redLight.classList.add('active');
startBtn.disabled = true;
setTimeout(changeLight, 5000);