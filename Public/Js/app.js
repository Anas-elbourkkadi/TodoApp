let body = document.body;
let text = document.querySelector('input');
let button = document.querySelector('button');
let containerParent = document.querySelector('.list');
let sentence = document.querySelectorAll('.sentence');

const modPage = document.querySelector('.bi-brightness-high-fill');
const grandParent = document.querySelector('.parent');
const tasksentencs = document.querySelectorAll('.task');

let changmode = false;
let Slist = [];

let checkcolor = () => {
    sentence.forEach((e) => {
        changmode
            ? e.classList.add('tasktext')
            : e.classList.remove('tasktext');

    })

}

let createTask = (v) => {

    let div = document.createElement('div');
    let divBtn = document.createElement('div');
    let p = document.createElement('p');


    p.classList.add('sentence');
    

    div.classList.add('task');
    divBtn.classList.add('btn');


    div.append(divBtn, p);
    containerParent.appendChild(div);
    sentence = document.querySelectorAll('.sentence');
    checkcolor();
    p.textContent = v;
}

button.addEventListener('click', () => {
    // Slist.push(text.value);
    if (text.value.trim()) {
        createTask(text.value);
        text.value = '';
    }
})

const lightmode = () => {
    body.style.backgroundColor = '#fff4ff';
    grandParent.style.backgroundImage = 'url("Public/images/images/bg-desktop-light.jpg")';
    text.style.backgroundColor = '#fff4ff';
    containerParent.style.backgroundColor = '#fff4ff';
    containerParent.style.boxShadow =
        '0 10px 30px rgba(0, 0, 0, 0.15)';

    checkcolor();
}

const darkmode = () => {
    body.style.backgroundColor = '#181824';
    grandParent.style.backgroundImage = 'url("Public/images/images/bg-desktop-dark.jpg")';
    text.style.backgroundColor = '#25273b';
    containerParent.style.backgroundColor = '#25273b';
    checkcolor();
}
modPage.addEventListener('click', () => {
    changmode = !changmode;
    changmode
        ? lightmode()
        : darkmode();
})

