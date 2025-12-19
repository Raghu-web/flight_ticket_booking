function searchFlights() {
    fetch('/search', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'}
    })
    .then(response => response.json())
    .then(flights => {
        let html = "<h3>Available Flights</h3>";

        flights.forEach(flight => {
            html += `
                <div class="flight-card">
                    <p><b>${flight.name}</b></p>
                    <p>Time: ${flight.time}</p>
                    <p>Price: ₹${flight.price}</p>
                    <button onclick="bookFlight('${flight.name}', ${flight.price})">
                        Book Now
                    </button>
                </div>
            `;
        });

        document.getElementById("results").innerHTML = html;
    });
}

function bookFlight(flight, price) {
    fetch('/book', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ flight, price })
    })
    .then(response => response.json())
    .then(data => {
        alert(
            data.message + "\n" +
            "Flight: " + data.flight + "\n" +
            "Amount: ₹" + data.price
        );
    });
}

