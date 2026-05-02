import os

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from .model_loader import load_model
from .utils import preprocess

app = FastAPI(
    title="Brain Tumor Detection API",
    description="AI-powered MRI analysis for tumor detection",
    version="1.0.0",
    license_info={
        "name": "Apache 2.0",
        "url": "https://www.apache.org/licenses/LICENSE-2.0.html",
    },
    openapi_tags=[
        {
            "name": "prediction",
            "description": "Tumor detection endpoints",
        },
        {
            "name": "health",
            "description": "Health check endpoints",
        },
    ],
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
model = load_model()

@app.get("/docs", include_in_schema=False)
def docs_redirect():
    return RedirectResponse(url="/api/docs")

@app.get("/redoc", include_in_schema=False)
def redoc_redirect():
    return RedirectResponse(url="/api/redoc")

@app.get("/")
def home():
    return {"message": "Brain Tumor Detection API"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    image = await file.read()

    try:
        img = preprocess(image)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    pred = float(model.predict(img)[0][0])
    threshold = float(os.getenv("PREDICTION_THRESHOLD", "0.5"))

    is_tumor = pred >= threshold
    tumor_probability = pred
    no_tumor_probability = 1.0 - pred

    return {
        "tumor": bool(is_tumor),
        "confidence": float(tumor_probability),
        "tumor_probability": float(tumor_probability),
        "no_tumor_probability": float(no_tumor_probability),
        "predicted_label": "Tumor" if is_tumor else "No Tumor",
        "threshold": float(threshold)
    }
