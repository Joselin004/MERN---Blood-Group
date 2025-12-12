from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/detect', methods=['POST'])
def detect_blood_group():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    
    # Mock detection: replace this with your actual detection code
    detected_blood_group = "A+"  # Replace with real detection result
    
    return jsonify({'bloodGroup': detected_blood_group})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
