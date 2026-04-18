// Initialize map
const map = L.map('map').setView([22.5726, 88.3639], 12); // Kolkata

// Tile Layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Locations data
const locations = [
    {
        name: "Eco Park",
        category: "park",
        coords: [22.6206, 88.4621],
        description: "A large urban park with lakes and gardens."
    },
    {
        name: "Indian Museum",
        category: "museum",
        coords: [22.5600, 88.3520],
        description: "The oldest museum in India."
    },
    {
        name: "Victoria Memorial",
        category: "museum",
        coords: [22.5448, 88.3426],
        description: "Historic monument and museum."
    },
    {
        name: "Park Street Restaurant",
        category: "restaurant",
        coords: [22.5535, 88.3500],
        description: "Popular dining destination."
    },
    {
        name: "Rabindra Sarobar",
        category: "park",
        coords: [22.5096, 88.3456],
        description: "A scenic lake and recreational area."
    }
];

let markers = [];

// Custom icon
const customIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [35, 35]
});

// Add markers
function loadMarkers(data) {
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];

    data.forEach(loc => {
        const marker = L.marker(loc.coords, { icon: customIcon })
            .addTo(map)
            .bindPopup(`
                <h3>${loc.name}</h3>
                <p><strong>Category:</strong> ${loc.category}</p>
                <p>${loc.description}</p>
            `);

        markers.push(marker);
    });
}

loadMarkers(locations);

// Search functionality
document.getElementById("searchInput").addEventListener("input", function () {
    const value = this.value.toLowerCase();
    const filtered = locations.filter(loc =>
        loc.name.toLowerCase().includes(value)
    );
    loadMarkers(filtered);

    if (filtered.length > 0) {
        map.setView(filtered[0].coords, 14);
    }
});

// Category filter
document.getElementById("categoryFilter").addEventListener("change", function () {
    const category = this.value;
    if (category === "all") {
        loadMarkers(locations);
    } else {
        const filtered = locations.filter(loc => loc.category === category);
        loadMarkers(filtered);
    }
});

// Geolocation
document.getElementById("geoBtn").addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const userCoords = [
                position.coords.latitude,
                position.coords.longitude
            ];

            L.marker(userCoords)
                .addTo(map)
                .bindPopup("📍 You are here")
                .openPopup();

            map.setView(userCoords, 14);
        });
    } else {
        alert("Geolocation not supported by your browser.");
    }
});
