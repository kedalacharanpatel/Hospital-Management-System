import streamlit as st
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error

# --- Dummy dataset generation ------------------------------------------------
def generate_dummy_data(n_samples=500):
    # Features: day_of_week (0-6), month (1-12), previous_admissions
    # Target1: admissions next day, Target2: discharge_time (hours)
    rng = np.random.default_rng(42)
    day_of_week = rng.integers(0, 7, size=n_samples)
    month = rng.integers(1, 13, size=n_samples)
    prev_admissions = rng.poisson(5, size=n_samples)  # avg 5 admissions previous day

    # admissions influenced by prev_admissions, day, month
    admissions = (
        prev_admissions * 0.6
        + (day_of_week == 5) * 2
        + (day_of_week == 6) * 1.5
        + rng.normal(0, 1, size=n_samples)
    ).clip(min=0)
    admissions = admissions.astype(int)

    # discharge_time in hours influenced by admissions and random noise
    discharge_time = (
        48 - admissions * 0.5 + rng.normal(0, 5, size=n_samples)
    ).clip(min=1)

    df = pd.DataFrame(
        {
            "day_of_week": day_of_week,
            "month": month,
            "prev_admissions": prev_admissions,
            "admissions": admissions,
            "discharge_time": discharge_time,
        }
    )
    return df

# --- Train models -----------------------------------------------------------
@st.cache_data(show_spinner=False)
def train_models(df):
    features = ["day_of_week", "month", "prev_admissions"]
    X = df[features]
    y_adm = df["admissions"]
    y_dis = df["discharge_time"]

    X_train, X_test, yadm_train, yadm_test = train_test_split(
        X, y_adm, test_size=0.2, random_state=1
    )
    _, _, ydis_train, ydis_test = train_test_split(
        X, y_dis, test_size=0.2, random_state=1
    )

    model_adm = RandomForestRegressor(n_estimators=100, random_state=1)
    model_adm.fit(X_train, yadm_train)
    pred = model_adm.predict(X_test)
    mae = mean_absolute_error(yadm_test, pred)

    model_dis = RandomForestRegressor(n_estimators=100, random_state=1)
    model_dis.fit(X_train, ydis_train)
    pred2 = model_dis.predict(X_test)
    mae2 = mean_absolute_error(ydis_test, pred2)

    return model_adm, model_dis, mae, mae2

# --- Streamlit interface ----------------------------------------------------
st.title("🏥 Hospital Bed Optimization System")

st.markdown(
    "This simple demo uses a RandomForest model trained on a dummy dataset to "
    "predict next-day admissions and expected discharge time."
)

# generate and show sample data
if st.checkbox("Show sample dataset"):
    df = generate_dummy_data()
    st.write(df.head())

# train models (cached)
df_full = generate_dummy_data()
model_adm, model_dis, mae_adm, mae_dis = train_models(df_full)

st.write(f"Admittance model MAE: {mae_adm:.2f} patients")
st.write(f"Discharge-time model MAE: {mae_dis:.2f} hours")

st.sidebar.header("### Input current status")
total_beds = st.sidebar.number_input("Total beds", min_value=1, value=100)
occupied_beds = st.sidebar.number_input(
    "Occupied beds", min_value=0, max_value=total_beds, value=70
)

st.sidebar.header("### Prediction features")
dow = st.sidebar.selectbox(
    "Day of week", options=list(range(7)), format_func=lambda x: [
        "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][x]
)
month = st.sidebar.selectbox("Month", options=list(range(1, 13)))
prev_adm = st.sidebar.number_input("Previous day admissions", min_value=0, value=5)

if st.sidebar.button("Run prediction"):
    query = pd.DataFrame(
        {"day_of_week": [dow], "month": [month], "prev_admissions": [prev_adm]}
    )
    pred_adm = model_adm.predict(query)[0]
    pred_dis = model_dis.predict(query)[0]

    st.subheader("🔮 Prediction results")
    st.write(f"**Next-day admissions:** {pred_adm:.1f} patients")
    st.write(f"**Expected discharge time:** {pred_dis:.1f} hours")

    util = occupied_beds / total_beds * 100
    st.subheader("📊 Utilization")
    st.write(f"Current bed utilization: {util:.1f}%")
    if util > 85:
        st.error("⚠️ Utilization is above 85% — risk of shortage!")
    else:
        st.success("✅ Utilization below threshold.")

# instructions
st.markdown(
    "---\n" "To run this app: `streamlit run hospital_bed_optimization.py`"
)
