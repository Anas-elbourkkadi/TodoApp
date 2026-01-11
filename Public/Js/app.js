let body = document.body;

let text = document.querySelector('input');
let button = document.querySelector('button');

let containerParent = document.querySelector('.list');

let Slist = [];

let f = (v) => {
   
        let div = document.createElement('div');
        let divBtn = document.createElement('div');
        let p = document.createElement('p');

        div.classList.add('task');
        divBtn.classList.add('btn');

        div.appendChild(divBtn);
        div.appendChild(p);
        containerParent.appendChild(div);

        p.textContent = `${v}`;
}

button.addEventListener('click', () => {
    // Slist.push(text.value);
    f(text.value);
    text.value = '';
})

