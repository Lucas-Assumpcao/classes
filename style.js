const elemento = {
    body : document.querySelector('body'),
    button : document.querySelector('button'),
    h1 : document.querySelector('h1'),
}

elemento.button.addEventListener('click', () => {
    elemento.body.classList.toggle('dark-mode');
    if(elemento.body.classList.contains('dark-mode')) {
        elemento.h1.innerText = 'Dark Mode';
        elemento.button.style.backgroundColor = 'white';
        elemento.button.style.color = 'black';

    } else {
        elemento.h1.innerText = 'Light Mode';
        elemento.button.style.backgroundColor = 'black';
        elemento.button.style.color = 'white';
    }
})  