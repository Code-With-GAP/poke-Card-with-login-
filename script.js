const container = document.querySelector(".container")
const email = document.querySelector(".email")
const pass = document.querySelector(".password")
const check = document.querySelector("#check-box")
const bar = document.querySelector(".bar")
const circle = document.querySelector(".circle")
const result =  document.querySelector(".result-box")
const results =  document.querySelector(".results")
const icon = document.querySelector(".icon")
const label =container.querySelectorAll("label")
const link = document.querySelector(".link")




let dark=true;

function darkoMode() {
    document.body.style.background="#f2f2f7ff"
    icon.style.background="black"
    icon.style.color="white"
    dark=false;
    
    label.forEach(label => {
        label.style.color="black"
    })

}


function lightMode() {
    document.body.style.background="#232325"
    icon.style.background="white"
    icon.style.color="black"
    dark=true;


    label.forEach(label => {
        label.style.color="white"
    })
}






let isSlide = false;

function moveCircle() {
    if (isSlide) {
        circle.style.transform="translateX(0)";
    } else {        
        const barWidth = bar.offsetWidth;
        const circleWidth = circle.offsetWidth;
        const distance = barWidth-circleWidth-2;
        circle.style.transform=`translateX(${distance}px)`
    }

    isSlide=!isSlide;
}



function login() {

    if (!check.checked) {
        result.innerHTML="first allow the term and condition.😒"
        results.innerHTML=""
        return;
    }

    const emailValue = email.value.trim();
    const passValue = pass.value.trim();

    if (emailValue==="" || passValue==="") {
        results.innerHTML="Please enter the email and password first. 😒"
        result.innerHTML=""
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailValue)) {
        results.innerHTML="Please enter a valid email address."
        result.innerHTML=""
        return;
    }

    moveCircle()
    email.value=""
    pass.value=""
    result.innerHTML="Login success, And your father's khoon pasine ki property is mine 😈😈"
    results.innerHTML=""
    showLink()








}

function showLink() {
    link.style.display="block"
}




circle.addEventListener('click', function () {
    moveCircle();
    login();
});




icon.addEventListener("click", function () {
    if (dark) {
        darkoMode()
    } else {
        lightMode()
    }
})

