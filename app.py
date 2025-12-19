from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/search', methods=['POST'])
def search_flights():
    # Dummy flight data (frontend simulation)
    flights = [
        {"name": "Air India AI-101", "time": "09:00 AM", "price": 5200},
        {"name": "IndiGo 6E-202", "time": "01:30 PM", "price": 6100},
        {"name": "Vistara UK-303", "time": "06:45 PM", "price": 4800}
    ]
    return jsonify(flights)

@app.route('/book', methods=['POST'])
def book_flight():
    data = request.json
    return jsonify({
        "message": "Ticket Booked Successfully!",
        "flight": data["flight"],
        "price": data["price"]
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=4200, debug=True)

