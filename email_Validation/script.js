function validateEmail(){

    let email = document.getElementById("email").value;

    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let message = document.getElementById("message");

    if(pattern.test(email)){
        message.innerText = "Valid Email Address";
        message.style.color = "green";
    }
    else{
        message.innerText = "Invalid Email Address";
        message.style.color = "red";
    }
}