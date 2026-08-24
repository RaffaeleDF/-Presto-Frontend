fetch('./prodotti.json').then((response)=> response.json()).then((data)=>{

    data.sort((a, b)=> Number(a.price) - Number(b.price)); //Ordino al caricamento della pagina i prodotti per prezzo

    let radioWrapper = document.querySelector('#radioWrapper');
    let cardWrapper = document.querySelector('#cardWrapper');

    function radioCreate(){
        let categories = data.map( (prodotto)=> prodotto.category); /*Perchè nel file json ho "category"*/ 

        /*Classe che mi restituisce, partendo da un array, un nuovo oggetto di tipo Set il quale contiene solo valori univoci.
        Array.from() mi ritrasforma il set in un array*/
        let uniqueCategories = Array.from(new Set(categories)); 
        uniqueCategories.forEach((category)=>{
            let div = document.createElement('div');
            div.classList.add('form-check');
            /*Come ID metto la categoria altrimenti non avrei ID univoci*/
            div.innerHTML = `
                <input class="form-check-input" type="radio" name="flexRadioDefault" id="${category}"> 
                <label class="form-check-label" for="${category}">
                    ${category}
                </label>
            `;
            radioWrapper.appendChild(div);
        });
    };

    radioCreate();


     function truncateWord(string){ // Nel caso le frasi delle card siano troppo lunghe le tronco 
        if (string.length > 35) {
            return string.slice(0,35) + '...';
        }else{
            return string; // Se è piu' corta di 15 mi da la stringa
        }
    }; 

    function showCards(array){
        cardWrapper.innerHTML = ''; // Mi serve per svuotare il wrapper ogni volta che clicco su un su un radio button
        array.forEach((prodotto, i)=>{
            let div = document.createElement('div');
            div.classList.add('card');
            div.innerHTML = `
                <img src="https://picsum.photos/${200 + i}" class="card-img-top img-fluid" alt="Immagine rappresentativa del prodotto">
                <div class="card-body">
                    <h5 class="card-title" title="${prodotto.name}">${truncateWord(prodotto.name)}</h5>
                    <p class="card-text">${prodotto.category}</p>
                    <p class="lead">${prodotto.price}€</p>
                    <a href="#" class="btn btn-custom2">Acquista</a>
                </div>
            `;
            cardWrapper.appendChild(div);
        })
    };

    showCards(data);

    let radioButtons = document.querySelectorAll('.form-check-input');

    /*In questa funzione ho bisogno di ottener un nuovo array partendo dalla categoria e gli elementi del nuovo array dovranno soddisfare la
    condizione per 1a quale 1a loro category sia uguale alla categoria che stiamo passando alla funzione */
    function filterByCategory(array){
        
        /* La categoria voglio trovarla partendo dalla lista di tutti i bottoni e usare il metodo . find() array su questa lista. 
        La condizione da utilizzare e' il bottone che possiede l'attributo checked. Dato che radioButtons è una nodeList uno .from */
        let categoria = Array.from(radioButtons).find((button) => button.checked).id;

        if (categoria != 'All') {
            let filtered = array.filter((prodotto)=> prodotto.category == categoria);
            return filtered;

        }else{
            return array; // Mi serve il return per il globalFilter
        }
    };

    radioButtons.forEach((button)=>{
        button.addEventListener('click', ()=>{
            setPriceInput(); // la metto così ogni volta che clicco su un radio button il massimo prezzo è il massimo prezzo del bottone selezionato
            globalFilter();
        })
    });

    let priceInput = document.querySelector('#priceInput');
    let priceValue = document.querySelector('#priceValue');

    /* Funziona per settare la barra dei prezzi */
    function setPriceInput(){
        let prices = filterByCategory(data).map((prodotto)=> Number(prodotto.price));
        prices.sort((a, b)=> a - b); //Ordino in maniera crescente
        let maxPrice = Math.ceil(prices.pop()); //Arrotondo per eccesso per avere un numero piu' preciso
        priceInput.max = maxPrice; //Al massimo della barra avrò il prezzo piu' alto
        priceInput.value = maxPrice; //Quando la barra va al max ho il prezzo piu' alto
        priceValue.innerHTML = maxPrice; //Al caricamento della pagina ho il massimo della barra
    };

    setPriceInput();

    function filterByPrice(array){
        let filtered = array.filter((prodotto)=> Number(prodotto.price) <= priceInput.value);
        return filtered;
    };

    priceInput.addEventListener('input', ()=>{
        priceValue.innerHTML = priceInput.value; //Vedo la label che si modifica quando muovo la barra
        globalFilter();
    });

    let wordInput = document.querySelector('#wordInput');

    function filterByWord(array){ //Mi fa cercare il prodotto
        let filtered = array.filter((prodotto) => prodotto.name.toLowerCase().includes(wordInput.value.toLowerCase())); //Se il nome che scrivo è inlcuso nel nome che cerco allora salva
        return filtered
    }

    wordInput.addEventListener('input', ()=>{
        globalFilter();
    })

    /* A ogni evento devono scattare tutte e tre le Funzioni di Filtro ma non devono siessereapplicate tutte e tre sull'array di partenza, bensi' siano concatenate 
    ed ognuna filtri il risultato della Funzione di Filtro precedente. Se non lo facessi i 3 filtri sarebbero indipendenti. */
    function globalFilter(){
        let filteredByCategory = filterByCategory(data); //array filtrato per categoria
        let filteredByPrice = filterByPrice(filteredByCategory); //array filtrato per categoria e per prezzo
        let filteredByWord = filterByWord(filteredByPrice); //array filtrato per categoria, per prezzo e per parola

        showCards(filteredByWord);
    }

})