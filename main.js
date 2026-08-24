
let reviews = [
    { name: 'Raffaele', body: 'Molto gentili e professionali', rank: 5},
    { name: 'Francesca', body: 'Non mi sono piaciuti!', rank: 1},
    { name: 'Maria', body: 'Si può migliorare qualcosa, ma ottimo', rank: 3},
]



// Counter  
const firstNumber = document.querySelector('#firstNumber');
const secondNumber = document.querySelector('#secondNumber');
const thirdNumber = document.querySelector('#thirdNumber');
let timeoutcheck = true;

/* I parametri sono: numero al quale vogliamo arrivare, elemento html e il tempo tra le iterazionii*/
function counters(n, element, time){ 
    let counter = 0;

    let interval = setInterval(()=> {
        if (counter < n){
            counter++
            element.innerHTML = counter;
        }else{
            clearInterval(interval);
        }
}, time);

    setTimeout(()=> {
        timeoutcheck = true;
    }, 10000); //10 secondi
};

// IntersectionObserve:

let watcher = new IntersectionObserver( (entries)=>{
    entries.forEach( (entry)=>{

        if(entry.isIntersecting && timeoutcheck){
            counters(1000, firstNumber, 1);
            counters(850, secondNumber, 1);
            counters(25, thirdNumber, 50);
            timeoutcheck = false;
        }
    })
})

watcher.observe(firstNumber); //Appena incontro il I numero contatore


// Reviews

let swiperWrapper = document.querySelector('.swiper-wrapper');

reviews.forEach((review)=>{ // Sto creando n div
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
        <div class="cardreview d-flex flex-column justify-content-center align-items-center">
            <p class="h4 text-center">${review.name}</p>
            <p class="lead text-center"><strong>${review.body}</strong></p>
            <div class="d-flex justify-content-center starwrappers">
            </div>
        </div>
    `
    swiperWrapper.appendChild(div);
});

let starwrappers = document.querySelectorAll('.starwrappers');
starwrappers.forEach((starwrapper, index) => {
    // Aggiungi le stelline piene
    for (let i = 1; i <= reviews[index].rank; i++) {
        let icon = document.createElement('i');
        icon.classList.add('fa-solid', 'fa-star', 'text-warning');
        starwrapper.appendChild(icon);
    }

    // Aggiungi le stelline vuote
    let difference = 5 - reviews[index].rank;
    for (let i = 1; i <= difference; i++) {
        let icon = document.createElement('i');
        icon.classList.add('fa-regular', 'fa-star', 'text-warning');
        starwrapper.appendChild(icon);
    }
});




// Swiper settings (codice preso da swiperjs.com) deve essere l'ultima cosa che faccio inerente lo swiper
const swiper = new Swiper('.swiper', { //.swiper serve per catturare lo swiper nell' html (è come se faccessi un querySelection)
    // Optional parameters
    direction: 'horizontal',
    //effect: 'flip',
    loop: true,

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});