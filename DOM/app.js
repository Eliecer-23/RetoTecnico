const form = document.querySelector("#productForm");
const cardsContainer = document.querySelector("#cardsContainer");

form.addEventListener("submit", function (event){
    
    event.preventDefault(); /* If we refresh the website it will stop the information from being erased*/
    const image = document.querySelector("#image").value.trim();  /* This variable will save the info / .value will save the value the user is giving into the function*/
    const title = document.querySelector("#title").value.trim();
    const description = document.querySelector("#description").value.trim();
    const price = parseFloat(document.querySelector("#price").value); /* parsefloat changes input the user is given into a numerical value instead of a text value*/
    const discount = parseFloat(document.querySelector("#discount").value);
    
    if(!price || isNaN(price) || price <= 0){
        alert("por favor, ingrese un precio valido mayor a 0");
        return; /* Stops the function */
    }

    if(isNaN(discount) || discount <0 || discount > 100){
        alert("El descuento debe ser un numero entre 0 a 100");
        return;
    }
    const finalPrice = price - (price*discount/100); /* formula to obtain the price minus the discount*/
    const finalDiscount = (price*discount/100);
    const card = document.createElement('article');
    card.classList.add('card');
    const img = document.createElement("img");
    img.src = image;
    img.alt = title;

    const productTitle = document.createElement("h2");
    productTitle.textContent=title;

    const productDescription = document.createElement("p");
    productDescription.textContent = description;

    const originalPrice = document.createElement("p");
    originalPrice.textContent = `precio original : $${price.toFixed()}`;

    const appliedDiscount = document.createElement("p");
    appliedDiscount.textContent = `Descuento es : $${finalDiscount.toFixed()}`; /* toFixed return a value into a whole number*/
    
    const finalPriceText=document.createElement("p");
    finalPriceText.textContent=`Precio Final es :$${finalPrice.toFixed()}`;
    
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent="eliminar";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function(event){
        event.preventDefault();
        card.remove();
    })

    deleteBtn.addEventListener('clic', function(){
    card.remove();
    });

    
    card.appendChild(img);
    card.appendChild(productTitle);
    card.appendChild(productDescription);
    card.appendChild(originalPrice);
    card.appendChild(appliedDiscount);
    card.appendChild(finalPriceText);
    card.appendChild(deleteBtn);

    cardsContainer.appendChild(card); 

    form.reset();


});