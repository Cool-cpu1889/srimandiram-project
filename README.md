# SriMandiram — AI Crowd Prediction & Spiritual Tourism Platform

SriMandiram is a full-stack web platform and machine learning service designed to help pilgrims plan temple visits across Gujarat's major pilgrimage sites (**Dwarkadhish**, **Somnath**, **Salangpur (Sarangpur)**, **Nageshwar**, and **Ambaji**). It combines an ML-powered crowd forecasting API with seva/darshan booking, real-time weather informatics, multi-language support, and a community stories portal.

---

## Key Features

### 1. AI / ML Crowd Prediction Engine (`crowd_prediction/`)
- **Predictive Model:** `RandomForestRegressor` (`scikit-learn`, `n_estimators=200`, `max_depth=15`) trained on historical attendance records fetched from Supabase (`crowd_ml_data`).
- **Engineered Features:** `temple_code`, `day_of_week`, `month`, `day_of_month`, `hour`, `minute`, `is_weekend`, `is_festival`, and `has_festival_name`.
- **REST Inference API:** Flask + Gunicorn microservice (`crowd_prediction/app.py`) exposing `POST /predict` with CORS enabled, closed-hour handling (10 PM–5 AM), and crowd-level classification (`Low`, `Moderate`, `High`) alongside estimated waiting times in `crowd.html`.

### 2. Product & Pilgrim Experience
- **Temple Explorer & Live Weather (`temple.html`):** Displays temple schedules, sevas, and live local weather via the Open-Meteo Forecast API.
- **Seva & Darshan Booking (`booking.html`):** Interactive ritual booking workflow with Razorpay Checkout SDK integration (test mode) and booking persistence to Supabase (`user_bookings` and `user_activity_logs`).
- **Multi-Language UI (`js/i18n.js`):** Client-side localization engine with `localStorage` language persistence (`srimandiram_lang`), plus GTranslate widget integration on `aarti.html`.
- **Auth, Accounts & Community Stories (`login.html`, `account.html`, `experience.html`, `admin.html`):** Supabase authentication (Google OAuth and email/password), user booking/activity history, media uploads to Supabase Storage (`experiences` bucket), and a moderation queue (`devotee_stories`).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6+), Font Awesome 6.5.2, Google Fonts |
| **ML & Backend API** | Python, Flask, Flask-CORS, Gunicorn, scikit-learn, pandas, joblib |
| **Database, Auth & Storage** | Supabase (PostgreSQL, Auth, Storage) |
| **External APIs / SDKs** | Open-Meteo Weather API, Razorpay Checkout SDK (test mode), GTranslate |

---

## Project Structure

```text
├── index.html                  # Landing page & temple directory
├── temple.html                 # Temple overview + live Open-Meteo weather
├── crowd.html                  # AI crowd prediction dashboard
├── booking.html                # Seva/Darshan booking & Razorpay checkout
├── timing.html / aarti.html    # Darshan & Aarti schedules
├── festivals.html              # Festival calendar
├── experience.html             # Community stories & media upload
├── login.html / account.html   # Supabase auth & pilgrim history
├── admin.html                  # Story moderation dashboard
├── js/
│   ├── supabase.js             # Supabase client & activity/booking helpers
│   ├── i18n.js                 # Multi-language dictionary & local temple data
│   └── temple-details.js       # Dynamic temple query helper
└── crowd_prediction/
    ├── app.py                  # Flask prediction API (/predict)
    ├── train_model.py          # Supabase data loader & RandomForest training script
    ├── crowd_model.pkl         # Serialized RandomForestRegressor artifact
    ├── requirements.txt        # Python runtime dependencies
    └── .env.example            # Template for Supabase training credentials
```

> **Note:** Third-party Unity WebGL VR build assets (`dwarka_verturl_riyality/`, >500 MB) are intentionally excluded via `.gitignore` to keep this repository lightweight and focused on the AI crowd-prediction pipeline and web product architecture.

---

## API Example (`POST /predict`)

```json
{
  "temple": "dwarkadhish",
  "selected_date": "2026-12-15",
  "day_of_week": 1,
  "month": 12,
  "day_of_month": 15,
  "hour": 10,
  "minute": 0,
  "is_weekend": 0,
  "is_festival": 0
}
```

Response:
```json
{
  "temple": "dwarkadhish",
  "selected_date": "2026-12-15",
  "predicted_crowd": 340,
  "crowd_level": "Moderate"
}
```

---

## Local Setup

### 1. Run the Frontend
Serve the root folder using any static HTTP server (e.g., VS Code Live Server or Python):
```bash
python -m http.server 5500
```
Open `http://localhost:5500/index.html` in your browser.

### 2. Run the Crowd Prediction API (`crowd_prediction/`)
```bash
cd crowd_prediction
python -m venv .venv
# Windows: .venv\Scripts\activate  |  macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python app.py
```
The API listens on `http://localhost:5000` (or the `PORT` environment variable). In `crowd.html`, `API_URL` points to the hosted Render endpoint (`https://srimandiram-crowd-api.onrender.com`); switch it to `http://localhost:5000` for local API testing.

### 3. Retrain the ML Model (Optional)
Copy `crowd_prediction/.env.example` to `crowd_prediction/.env` and fill in your Supabase credentials:
```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_key
```
Install `python-dotenv` and `supabase`, then run:
```bash
python train_model.py
```
