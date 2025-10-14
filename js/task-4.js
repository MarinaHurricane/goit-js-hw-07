const regForm = document.querySelector(".login-form");

regForm.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
    event.preventDefault();
    const data = {};
    const form = event.target;
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value.trim();
    data.email = email;
    data.password = password;
    if (!email || !password) {
        alert("All form fields must be filled in");
        return;
    };
    console.log(data);
    regForm.reset();
};


