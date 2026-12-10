from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load trained ML model
model = joblib.load("crowd_model.pkl")


# IMPORTANT:
# These codes must match the codes used while training the model.
TEMPLE_CODES = {
    "sarangpur": 0,
    "dwarkadhish": 1,
    "somnath": 2,
    "nageshwar": 3,
    "ambaji": 4
}


# Temple closed hours
def is_temple_closed(hour):
    return hour >= 22 or hour <= 5


# Home route
@app.route("/")
def home():

    return jsonify({
        "message": "SriMandiram Crowd Prediction API is running"
    })


# Prediction route
@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        # ------------------------------------------------
        # Get data from frontend
        # ------------------------------------------------

        temple = data.get("temple")

        selected_date = data.get("selected_date")

        day_of_week = data.get("day_of_week")

        month = data.get("month")

        day_of_month = data.get("day_of_month")

        hour = data.get("hour")

        minute = data.get("minute")

        is_weekend = data.get("is_weekend")

        is_festival = data.get("is_festival")


        # ------------------------------------------------
        # Check temple
        # ------------------------------------------------

        if temple not in TEMPLE_CODES:

            return jsonify({
                "error": "Invalid temple"
            }), 400


        # ------------------------------------------------
        # Check date
        # ------------------------------------------------

        if not selected_date:

            return jsonify({
                "error": "Date is required"
            }), 400


        # ------------------------------------------------
        # Check required values
        # ------------------------------------------------

        required_values = [
            day_of_week,
            month,
            day_of_month,
            hour,
            minute,
            is_weekend,
            is_festival
        ]

        if any(
            value is None
            for value in required_values
        ):

            return jsonify({
                "error": "Missing prediction data"
            }), 400


        # ------------------------------------------------
        # Temple code
        # ------------------------------------------------

        temple_code =TEMPLE_CODES[temple]


        # ------------------------------------------------
        # Festival name feature
        #
        # Our training model used:
        #
        # has_festival_name = 1
        # when festival = true
        # ------------------------------------------------

        has_festival_name = (
            1
            if is_festival
            else 0
        )


        # ------------------------------------------------
        # Create ML input
        # ------------------------------------------------

        input_data = pd.DataFrame([{

            "temple_code":
                temple_code,

            "day_of_week":
                day_of_week,

            "month":
                month,

            "day_of_month":
                day_of_month,

            "hour":
                hour,

            "minute":
                minute,

            "is_weekend":
                is_weekend,

            "is_festival":
                is_festival,

            "has_festival_name":
                has_festival_name

        }])


        # ------------------------------------------------
        # Closed hours
        #
        # Don't ask ML model to predict when
        # temple is closed.
        # ------------------------------------------------

        if is_temple_closed(hour):

            return jsonify({

                "temple":
                    temple,

                "selected_date":
                    selected_date,

                "predicted_crowd":
                    0,

                "crowd_level":
                    "Closed",

                "message":
                    "Temple is closed during this time."

            })


        # ------------------------------------------------
        # ML Prediction
        # ------------------------------------------------

        prediction = model.predict(input_data)[0]


        predicted_crowd = max(0,round(prediction))


        # ------------------------------------------------
        # Crowd level
        # ------------------------------------------------

        if predicted_crowd < 200:

            crowd_level = "Low"

        elif predicted_crowd < 500:

            crowd_level = "Moderate"

        else:

            crowd_level = "High"


        # ------------------------------------------------
        # Send result to frontend
        # ------------------------------------------------

        return jsonify({

            "temple":
                temple,

            "selected_date":
                selected_date,

            "predicted_crowd":
                predicted_crowd,

            "crowd_level":
                crowd_level

        })


    except Exception as error:

        print(
            "Prediction error:",
            error
        )

        return jsonify({

            "error":
                "Prediction failed",

            "message":
                str(error)

        }), 500


# ------------------------------------------------
# Start Flask server
# ------------------------------------------------

if __name__ == "__main__":
    import os

    port = int(os.environ.get("PORT", 5000))

    app.run(
        host="0.0.0.0",
        port=port,
        debug=False
    )
