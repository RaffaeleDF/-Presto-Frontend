let opener = document.querySelector('.opener');
let circle = document.querySelector('.circle');
let flipCard = document.querySelector('.flip-card');

let checkMovie = false; // Variabile che mi serve per vedere l'effetto di move

let artigiani = [
    {
        name: 'Luca Ferri',
        description: 'Maestro orafo specializzato nella creazione di gioielli su misura e lavorazioni artigianali.',
        url: '../assets/artigiani/artigiano1.png'
    },
    {
        name: 'Sofia Romano',
        description: 'Orafa specializzata nella lavorazione dell’oro e nella realizzazione di gioielli dal design contemporaneo.',
        url: '../assets/artigiani/artigiano2.png'
    },
    {
        name: 'Marco Esposito',
        description: 'Artigiano esperto nel restauro di gioielli antichi e nella valorizzazione di pezzi unici.',
        url: '../assets/artigiani/artigiano3.png'
    },
    {
        name: 'Elena Vitale',
        description: 'Gemmologa e designer, cura la selezione delle pietre e la progettazione di gioielli personalizzati.',
        url: '../assets/artigiani/artigiano4.png'
    }
];

artigiani.forEach((creatore) => { /* Per ogni artigiano mi crea un cerchio */
    let div = document.createElement('div');
    div.style.backgroundImage = `url(${creatore.url})`
    div.classList.add('moved');
    circle.appendChild(div);
});

let movedDivs = document.querySelectorAll('.moved');

opener.addEventListener('click', () => {
    if (checkMovie == false) {
        opener.style.transform = `rotate(45deg)`; /* Faccio ruotare anche l'opener */
        movedDivs.forEach((moved, i) => {
            let angle = (360 * i) / movedDivs.length; /* Così ho 4 angoli diversi (dx,sx,su e giu') */
            moved.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`; /* L'ultimo "rotate" serve per non farmi ruotare le immagini nei cerchi */
        });
        checkMovie = true;
    } else {
        checkMovie = false;
        opener.style.transform = ``;
        movedDivs.forEach((moved, i) => {
            moved.style.transform = ``;
        });
        flipCard.classList.add('d-none'); /* così quando clicco il cerchio al centro la card scopare */
    }
});

let innerFace = document.querySelector('.inner-face');
let cardName = document.querySelector('#name');
let cardDescription = document.querySelector('#description');

movedDivs.forEach( (moved, i)=>{ /* Scorro gli artigiani */
    moved.addEventListener('click', ()=>{
        flipCard.classList.remove('d-none') /* così quando clicco il cerchio al centro la card copare */
        let creator = artigiani[i];
        innerFace.style.backgroundImage = `url(${creator.url})`
        cardName.innerHTML = creator.name;
        cardDescription.innerHTML = creator.description;

    })
})
