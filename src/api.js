const API_URL = "http://localhost:3000";

export async function getEvents() {
    try {
        const response = await fetch(`${API_URL}/events`);
        if (!response.ok) throw new Error("Failed to fetch events");
        return await response.json();
    } catch (error) {
        console.error("Error in getEvents:", error);
        return [];
    }
}



