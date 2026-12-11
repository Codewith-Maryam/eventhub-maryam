const API_URL = "http://localhost:3000";

export async function getEvents() {
    try {
        const response = await fetch(`${API_URL}/events`);
        if (!response.ok) throw new Error("Failed to fetch events");
        return await response.json();
    } catch (error) {
        console.error("Error in getEvents:", error);
        throw error;
    }
}
export async function getEvent(id) {
    try {
        const response = await fetch(`${API_URL}/events/${id}`);
        if (!response.ok) throw new Error("Event not found");
        return await response.json();
    } catch (error) {
        console.error("Error in getEvent:", error);
        return null;
    }
}
export async function createBooking(bookingData) {
    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookingData)
        });
        if (!response.ok) throw new Error("Failed to create booking");
        return await response.json();
    } catch (error) {
        console.error("Error in createBooking:", error);
        return null;
    }
}