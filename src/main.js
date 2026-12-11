import './style.css';
import { getEvents } from './api.js';
import { filterEvents } from './filter.js';
import { createEventCard } from './render.js';
const eventGrid = document.querySelector('.event-grid');

let allEvents = [];

function renderCards(eventsToRender) {
    eventGrid.innerHTML = ""; // Clear the grid
    eventsToRender.forEach(function(event) {
        const card = createEventCard(event);
        eventGrid.appendChild(card);
    });
}
async function displayEvents() {
    eventGrid.innerHTML = "<p style='text-align:center; padding: 20px;'>Loading events...</p>";

    try {
        allEvents = await getEvents(); 

        if (allEvents.length === 0) {
            eventGrid.innerHTML = "<p style='text-align:center; padding: 20px;'>No events found.</p>";
            return;
        }

        renderCards(allEvents); // Render all 20 events 

    } catch (error) {
        eventGrid.innerHTML = "<p style='text-align:center; padding: 20px; color: red;'>Error loading events.</p>";
    }
}
const filterForm = document.getElementById("filter-form");

filterForm.addEventListener("submit", function(event) {
    event.preventDefault(); 
    
    // Grab the values from the HTML
    const searchText = document.getElementById("search-input").value;
    const category = document.getElementById("category-select").value;
    const city = document.getElementById("city-select").value;

    // Filter the events using your filter.js logic
    const filtered = filterEvents(allEvents, searchText, category, city);

    // Re-render only the filtered events
    renderCards(filtered);
});


displayEvents();