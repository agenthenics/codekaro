let nameInput = document.getElementById('nameInput');
let ageInput = document.getElementById('ageInput');
let developerInput = document.getElementById('developerInput');

let savebtn = document.querySelector('#saveButton');

savebtn.addEventListener('click', function() {
    let name = nameInput.value;
    let age = ageInput.value;
    let isDeveloper = developerInput.value;

    localStorage.setItem('name', name);
    localStorage.setItem('age', age);
    localStorage.setItem('isDeveloper', isDeveloper);
    updateUserInfo();
});

updateUserInfo();

function updateUserInfo() {
    let name = localStorage.getItem('name');
    let age = localStorage.getItem('age');
    let isDeveloper = localStorage.getItem('isDeveloper');
    let setName = document.querySelector('#name');
    let setAge = document.querySelector('#age');
    let setDeveloper = document.querySelector('#developer');


    if (name) {
        setName.innerHTML = name;
    }
    if (age) {
        setAge.innerHTML = age;
    }
    if (isDeveloper) {
        setDeveloper.innerHTML = isDeveloper;
    }
}

// Session Storage
let increment = document.querySelector('#incrementButton');
let decrement = document.querySelector('#decrementButton');


function updateCount() {
    let count = sessionStorage.getItem('count') || 0;
    let setCount = document.querySelector('#sessionValue');
    setCount.innerHTML = count;
}

updateCount();

increment.addEventListener('click', function() {
    let count = sessionStorage.getItem('count') || 0;
    if (count && parseInt(count) >= 0) {
        count = parseInt(count) + 1;
        decrement.classList.remove('disabled');
        decrement.style.opacity = '1';
    } else {
        count = 1;
    }
    sessionStorage.setItem('count', count);
    updateCount();
});

decrement.addEventListener('click', function() {
    let count = sessionStorage.getItem('count') || 0;
    if (count && parseInt(count) > 0) {
        count = parseInt(count) - 1;
    }else{
        decrement.classList.add('disabled');
        decrement.style.opacity = '0.5';
    }
    sessionStorage.setItem('count', count);
    updateCount();
});