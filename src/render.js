export function createEventCard(event) {
    const article = document.createElement("article");
    article.className = "event-card";

    const dateObj = new Date(event.date);
    const formattedDate = dateObj.toDateString().toUpperCase();
    const formattedPrice = event.price === 0 ? "Free" : "LKR " + event.price;
    const remainingSeats = event.seatsTotal - event.seatsBooked;

    const cardTop = document.createElement("div");
    cardTop.className = `card-top bg-${event.category.toLowerCase()}`;
    
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = event.category; 

    const heartBtn = document.createElement("button");
    event.stopPropagation();
    heartBtn.className = "heart-btn";
    heartBtn.textContent = "♡"; 
    heartBtn.addEventListener("click", () => {
        heartBtn.textContent = heartBtn.textContent === "♡" ? "❤️" : "♡";
        
    });

    cardTop.appendChild(badge);
    cardTop.appendChild(heartBtn);

    
    const cardBottom = document.createElement("div");
    cardBottom.className = "card-bottom";

    const dateP = document.createElement("p");
    dateP.className = "event-date";
    dateP.textContent = formattedDate; 

    const titleH3 = document.createElement("h3");
    titleH3.textContent = event.title; 
    const locationP = document.createElement("p");
    locationP.className = "event-location";
    locationP.textContent = `${event.venue}, ${event.city}`; 
    const footerDiv = document.createElement("div");
    footerDiv.className = "card-footer";

    const priceSpan = document.createElement("span");
    priceSpan.className = "price";
    priceSpan.innerHTML = `<strong>${formattedPrice}</strong>`; 
    const seatsSpan = document.createElement("span");
    seatsSpan.className = "seats";
    seatsSpan.textContent = `${remainingSeats} seats left`;

    footerDiv.appendChild(priceSpan);
    footerDiv.appendChild(seatsSpan);

    cardBottom.appendChild(dateP);
    cardBottom.appendChild(titleH3);
    cardBottom.appendChild(locationP);
    cardBottom.appendChild(footerDiv);


    article.appendChild(cardTop);
    article.appendChild(cardBottom);
        
    article.addEventListener("click", function() {
        window.location.href = `detail.html?id=${event.id}`;
    });
    return article;

   
}