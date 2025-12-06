from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import json

app = Flask(__name__)
CORS(app)

# Sample carbon footprint data (in kg CO2e)
CARBON_FACTORS = {
    'electronics': 0.05,  # per gram
    'clothing': 0.02,     # per gram
    'food': 0.03,         # per gram
    'furniture': 0.01,    # per gram
    'other': 0.025        # per gram
}

# Transportation emissions (kg CO2e per km per kg)
TRANSPORT_EMISSIONS = {
    'air': 0.5,
    'truck': 0.1,
    'ship': 0.04,
    'train': 0.03
}

@app.route('/api/calculate', methods=['POST'])
def calculate_footprint():
    try:
        data = request.json
        
        # Extract product details
        weight = float(data.get('weight', 0))  # in grams
        category = data.get('category', 'other').lower()
        distance = float(data.get('distance', 0))  # in km
        transport_mode = data.get('transport_mode', 'truck')
        
        # Calculate manufacturing emissions
        manufacturing_emissions = weight * CARBON_FACTORS.get(category, CARBON_FACTORS['other'])
        
        # Calculate transportation emissions
        transport_emission_factor = TRANSPORT_EMISSIONS.get(transport_mode, TRANSPORT_EMISSIONS['truck'])
        transport_emissions = weight * distance * transport_emission_factor / 1000  # convert to kg
        
        # Total carbon footprint
        total_emissions = manufacturing_emissions + transport_emissions
        
        return jsonify({
            'success': True,
            'manufacturing_emissions': round(manufacturing_emissions, 2),
            'transport_emissions': round(transport_emissions, 2),
            'total_emissions': round(total_emissions, 2),
            'unit': 'kg CO2e'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/')
def index():
    return app.send_static_file('index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('static', path)

if __name__ == '__main__':
    os.makedirs('static', exist_ok=True)
    app.run(debug=True, port=5000, host='0.0.0.0')
