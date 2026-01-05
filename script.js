function myform(){
    let firstname = document.getElementById("firstname").value;
    let lastname = document.getElementById("lastname").value;
    let email = document.getElementById("email").value;
    let general = document.getElementById("general").value;
    let support = document.getElementById("support").value;
    let message = document.getElementById("message").value;
    let check = document.getElementById("check").value;
    let error = document.getElementById("error");
    let error2 = document.getElementById("error2");
    let error3 = document.getElementById("error3");
    let error4 = document.getElementById("error4");

    if(firstname == "" || firstname == null){
        error.textContent = "First Name cannot be empty!";
        return false;
    }
    if(lastname == "" || lastname == null){
        error2.textContent = "Last Name cannot be empty!";
        return false;
    }
    if(email == "" || email == null){
        error3.textContent = "Email cannot be empty!";
        return false;
    }
    if(message == "" || email == null){
        error4.textContent = "Kindly fill in this field.";
        return false;
    }

    // error.textContent = "";
    // return false;

    alert(`Dear ${firstname} ${lastname}, your form has been successfully submitted. An email would be sent to ${email} for verification. Thank you!`)
}