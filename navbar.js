// Cattura elementi
let navbar = document.querySelector('#navbar');
let btncollapse = document.querySelector('#btncollapse');
let check = false; //variabile di appoggio per far ruotare il button della collapse personalizzato

// Navbar settings
window.addEventListener('scroll', ()=>{
    if(window.scrollY > 0){
        navbar.style.height = '70px'; 
        navbar.classList.add('ridotta'); //Mi serve per riallineare gli elementi
    }else{
        navbar.style.height = '110px'; //stesso valore presente in style.css
        navbar.classList.remove('ridotta');
    }

})

//Per schermi piccoli
btncollapse.addEventListener('click', ()=>{
    if(check == false){
        check = true;
        btncollapse.style.transform = 'rotate(180deg)';
    }else{
        check = false;
        btncollapse.style.transform = 'rotate(0deg)';
    }
})

// End navbar settings