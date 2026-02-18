function login(e){
    e.preventDefault();

    let allForms = document.forms;
    let myForm = allForms.loginForm;

    let emailElem = myForm.email;
    let passwordElem = myForm.password;

    let email = emailElem.value;
    let password = passwordElem.value;

    if(email == "" || password == ""){
        alert("Please fill all the details");
        return;
    }

    alert("Login Successful ✅");
    console.log(email, password);

    emailElem.value = "";
    passwordElem.value = "";
}
