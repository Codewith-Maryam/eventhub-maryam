// 1. formatPrice
function formatPrice(amount) {
    return "LKR " + amount;
}

// 2. seatsLeft
function seatsLeft(total, booked) {
    return total - booked;
}

// 3. formatDate
function formatDate(dateString) {
    // Basic string splitting 
    // Input: "2026-12-12T18:00:00+05:30"
    
    let dateParts = dateString.split("T"); // Splits into ["2026-12-12", "18:00:00+05:30"]
    let dateOnly = dateParts[0];           // "2026-12-12"
    let timeOnly = dateParts[1];           // "18:00:00+05:30"
    
    let yearMonthDay = dateOnly.split("-"); // ["2026", "12", "12"]
    let year = yearMonthDay[0];
    let month = yearMonthDay[1];
    let day = yearMonthDay[2];
    
    let hourMinSec = timeOnly.split(":");   // ["18", "00", "00+05:30"]
    let hour = hourMinSec[0];
    let minute = hourMinSec[1];

    // Convert 24-hour time to 12-hour time 
    let ampm = "AM";
    let finalHour = Number(hour);
    
    if (finalHour >= 12) {
        ampm = "PM";
        if (finalHour > 12) {
            finalHour = finalHour - 12;
        }
    }
    
  //final output together
    return day + "/" + month + "/" + year + " - " + finalHour + ":" + minute + " " + ampm;
}

//just for testing 
console.log("Testing formatPrice:");
console.log(formatPrice(1500));

console.log("Testing seatsLeft:");
console.log(seatsLeft(80, 32)); 

console.log("Testing formatDate:");
console.log(formatDate("2026-12-12T18:00:00+05:30")); 


const events = [
    { id: 1, title: "React Colombo Meetup", category: "Tech", city: "Colombo", price: 1500 },
    { id: 2, title: "Galle Fort Photo Walk", category: "Workshop", city: "Galle", price: 2500 },
    { id: 3, title: "Kandy Drummers Live", category: "Music", city: "Kandy", price: 3000 },
    { id: 4, title: "Node.js Study Group", category: "Tech", city: "Colombo", price: 0 },
    { id: 5, title: "Jaffna Food Festival", category: "Food", city: "Jaffna", price: 500 }
];

function filterEvents(category) {
    return events.filter(function(event) {
        if (event.category === category) {
            return true;
        } else {
            return false;
        }
    });
}
console.log(filterEvents("Tech"));

