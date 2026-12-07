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