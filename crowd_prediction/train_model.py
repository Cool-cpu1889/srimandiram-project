import os
import pandas as pd
import joblib
from dotenv import load_dotenv
from supabase import create_client
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score

# --------------------------------------------------
# 1. Load Supabase credentials
# --------------------------------------------------

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("SUPABASE_URL or SUPABASE_KEY is missing from .env")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# --------------------------------------------------
# 2. Get ML-ready data from Supabase
# --------------------------------------------------

print("Connecting to Supabase...")

data = []

start = 0
batch_size = 1000

while True:
    response = (
        supabase
        .table("crowd_ml_data")
        .select("*")
        .range(start, start + batch_size - 1)
        .execute()
    )

    batch = response.data

    if not batch:
        break

    data.extend(batch)

    print(f"Fetched rows: {len(data)}")

    if len(batch) < batch_size:
        break

    start += batch_size

if not data:
    raise ValueError("No data found in crowd_ml_data")

df = pd.DataFrame(data)

print(f"Total rows received: {len(df)}")

# --------------------------------------------------
# 3. Convert categorical values
# --------------------------------------------------

# Convert temple UUID into numerical category
df["temple_code"] = pd.Categorical(df["temple_id"]).codes

print("\nTemple code mapping:")
print(
    df[["temple_id", "temple_code"]]
    .drop_duplicates()
    .sort_values("temple_code")
    .to_string(index=False)
)

# Festival name:
# Instead of directly giving text to Random Forest,
# convert it into a simple numeric indicator.
df["has_festival_name"] = df["festival_name"].notna().astype(int)

# --------------------------------------------------
# 4. Select ML features
# --------------------------------------------------

features = [
    "temple_code",
    "day_of_week",
    "month",
    "day_of_month",
    "hour",
    "minute",
    "is_weekend",
    "is_festival",
    "has_festival_name"
]

X = df[features]
y = df["actual_crowd"]

print("\nFeatures used:")
for feature in features:
    print(f"- {feature}")

print(f"\nTarget: actual_crowd")

# --------------------------------------------------
# 5. Split data into training and testing
# --------------------------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)

print("\nData split:")
print(f"Training rows: {len(X_train)}")
print(f"Testing rows: {len(X_test)}")

# --------------------------------------------------
# 6. Create Random Forest model
# --------------------------------------------------

print("\nTraining Random Forest model...")

model = RandomForestRegressor(
    n_estimators=200,
    max_depth=15,
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

print("Model training completed.")

# --------------------------------------------------
# 7. Test the model
# --------------------------------------------------

predictions = model.predict(X_test)

mae = mean_absolute_error(y_test, predictions)
r2 = r2_score(y_test, predictions)

print("\n-----------------------------")
print("MODEL RESULTS")
print("-----------------------------")
print(f"Mean Absolute Error: {mae:.2f} devotees")
print(f"R² Score: {r2:.4f}")
print("-----------------------------")

joblib.dump(model, "crowd_model.pkl")

print("\nModel saved successfully as crowd_model.pkl")