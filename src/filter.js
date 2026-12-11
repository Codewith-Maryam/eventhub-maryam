export function filterEvents(events, searchText, category, city) {
    return events.filter(function(event) {
        const matchesSearch = event.title.toLowerCase().includes(searchText.toLowerCase());
        
        const matchesCategory = category === "All" || event.category === category;
        
        const matchesCity = city === "All" || event.city === city;
        
        // Return true ONLY if all three match
        return matchesSearch && matchesCategory && matchesCity;
    });
}