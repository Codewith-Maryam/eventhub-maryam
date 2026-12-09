import './style.css'
import { getEvents } from './api.js';

// 1. Select the empty container from your HTML
const eventGrid = document.querySelector('.event-grid');

// 2. Create the function that builds the cards
async function displayEvents() {
    const events = await getEvents(); 

    eventGrid.innerHTML = ""; 
    

    events.forEach(function(event) {

        const dateObj = new Date(event.date);
        const formattedDate = dateObj.toDateString().toUpperCase(); 

        const formattedPrice = event.price === 0 ? "Free" : "LKR " + event.price;

        const remainingSeats = event.seatsTotal - event.seatsBooked;

        const cardHTML = `
            <article class="event-card">
                <div class="card-top bg-${event.category.toLowerCase()}">
                    <span class="badge">${event.category}</span>
                    <button class="heart-btn">0</button>
                </div>
                <div class="card-bottom">
                    <p class="event-date">${formattedDate}</p>
                    <h3>${event.title}</h3>
                    <p class="event-location">${event.venue}, ${event.city}</p>
                    <div class="card-footer">
                        <span class="price"><strong>${formattedPrice}</strong></span>
                        <span class="seats">${remainingSeats} seats left</span>
                    </div>
                </div>
            </article>`;
        eventGrid.innerHTML += cardHTML;
    });
}

// 3. Run the function when the page loads
displayEvents();