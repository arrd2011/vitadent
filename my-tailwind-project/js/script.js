const btn = document.getElementById("btn");
const menu = document.getElementById("menu");

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    if(menu.classList !== 'hidden') {
        menu.classList.add('flex')
    }
});
