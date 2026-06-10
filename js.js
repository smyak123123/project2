const global = {
    store: []
}

function validateName(inputName) {
    return inputName.value.length >= 4
}

function validateJob(inputJob) {
    return inputJob.value.length >= 6
}

function validateNumber(inputNumber) {
    const value = inputNumber.value;
    return value !== "" && /^\d+$/.test(value);
}

let inputName = document.getElementById('name');
let inputJob = document.getElementById('job');
let inputNumber = document.getElementById('num');
const errorBlock = document.getElementById('errorBlock');

function addus(n, j, num) {
    const us = {
        name: n,
        job: j,
        number: num,
        id: Date.now()
    }
    return us
}

const addb = document.getElementById('add')
addb.addEventListener('click', () => {
    errorBlock.textContent = '';
    if (!validateName(inputName)) {
        errorBlock.textContent = 'Неправильный ввод имени!';
        return;
    }
    if (!validateNumber(inputNumber)) {
        errorBlock.textContent = 'Неправильный ввод номера!';
        return;
    }
    if (!validateJob(inputJob)) {
        errorBlock.textContent = 'Неправильный ввод должности!';
        return;
    }
    global.store.push(addus(inputName.value, inputJob.value, inputNumber.value))
    table()
    inputName.value = '';
    inputJob.value = '';
    inputNumber.value = '';
    console.log(global.store)
})

function clears() {
    if (global.store.length === 0) {
        return;
    }
    global.store = [];
    table()
    console.log(global.store)
}

const clearbt = document.getElementById('clear')
clearbt.addEventListener("click", clears);

function deleteUser(id) {
    global.store = global.store.filter(user => user.id !== id);
    table()
      console.log()
}

function table() {
    let tbody = document.getElementById('table-d');
    if (!tbody) return;
    tbody.innerHTML = "";
    for(let i = 0; i < global.store.length; i++) {
        tbody.innerHTML += `
            <tr>
                <td>${global.store[i].name}</td>
                <td>${global.store[i].job}</td>
                <td>${global.store[i].number}</td>
                <td><button onclick="deleteUser(${global.store[i].id})">Удалить</button></td>
            </tr>
        `;
        console.log(global.store[i].namee,global.store[i].job,global.store[i].number)
    }
}

document.addEventListener('DOMContentLoaded', function() {
    table();
});