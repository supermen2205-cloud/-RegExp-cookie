const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const result = document.getElementById("result");


form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userName = name.value;
    const userEmail = email.value;
    const userPassword = password.value;

    if(userName.trim() === ""){
        result.textContent = "Введите имя";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(userEmail)) {
        result.textContent = "Введите правильный почтовый ящик";
        return;
    }

    if(userPassword.lenght < 10){
        result.textContent = "Пароль должен содержать минимум 10 символов";
        return; 
    }

    result.textContent = "Заявка отправлена";
});

const save = document.getElementById("save");
save.addEventListener("click", ()=>{
    document.cookie = "Name - " + encodeURIComponent(name.value.trim()) + "; Max-Age = 3600; Path=/; SameSite=Lax;"
    result.textContent = "Имя сохранено";
})
