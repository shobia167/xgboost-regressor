from flask import Flask, render_template, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

# Load XGBoost Model
model = joblib.load("xgboost.pkl")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        enginesize = float(data["enginesize"])
        horsepower = float(data["horsepower"])
        curbweight = float(data["curbweight"])

        features = np.array([
            [enginesize, horsepower, curbweight]
        ])

        prediction = model.predict(features)

        return jsonify({
            "prediction": round(float(prediction[0]), 2)
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True)