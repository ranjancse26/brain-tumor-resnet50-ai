# Architecture

## Overview
This diagram shows the complete architecture of the Brain Tumor Detection System using ResNet50 CNN.

The system implements a production-ready deep learning pipeline for automated brain tumor classification from MRI scans, achieving 98.5% validation accuracy with sub-second inference times.

## System Components

### 1. Data Layer
- Source: 10,000+ MRI images (Yes/No tumor classification)
- Preprocessing: ResNet50-specific normalization and augmentation
- Pipeline: ImageDataGenerator with train/validation split
- Augmentation: Rotation (+-15), zoom (10%), horizontal flip
- Output: Saved ResNet50 model (.h5 format)

### 2. Training Pipeline
- Framework: TensorFlow 2.x / Keras
- Base Model: ResNet50 (ImageNet pretrained weights)
- Strategy: Transfer learning with fine-tuning
  - Phase 1: Train classifier head only (10 epochs, lr=1e-4)
  - Phase 2: Fine-tune top 30 ResNet layers (5 epochs, lr=1e-5)
- Callbacks:
  - ModelCheckpoint (save best val_accuracy)
  - EarlyStopping (patience=4)
  - ReduceLROnPlateau (factor=0.2, patience=2)

### 3. Model Architecture
`
Input (224x224x3)
    v
ResNet50 Backbone (frozen initially)
    v
GlobalAveragePooling2D
    v
BatchNormalization
    v
Dense(128, relu)
    v
Dropout(0.5)
    v
Dense(1, sigmoid) -> [0, 1] probability
`

### 4. Backend API
- Framework: FastAPI (async)
- Endpoint: POST /predict
- Input: MRI image upload (multipart/form-data)
- Processing:
  1. Image preprocessing (ResNet50 preprocess_input)
  2. Model inference
  3. Threshold comparison (default: 0.5)
- Output: JSON with tumor classification, confidence scores
- Deployment: Docker containerized (port 8000)

### 5. Frontend Application
- Framework: Next.js 13
- Styling: Tailwind CSS + Framer Motion
- Features:
  - Drag-and-drop image upload
  - Real-time prediction results
  - Confidence visualization
  - Responsive design

### 6. Deployment & Inference
- Model Serving: TensorFlow Keras .h5 file
- Inference Time: <1 second per image
- Validation Accuracy: 98.5%

## Tech Stack
- Deep Learning: Keras, ResNet50 (Transfer Learning)
- Backend: FastAPI (async REST API)
- Frontend: Next.js 13 + Tailwind CSS + Framer Motion
- Data Processing: TensorFlow preprocessing, ImageDataGenerator

## Data Flow
`
MRI Images -> Preprocessing -> ResNet50 Feature Extractor
    -> Custom Dense Layers -> Sigmoid Output -> Classification
    v
FastAPI /predict endpoint -> Model Inference -> JSON Response
    v
Next.js Frontend -> Display Results -> User Interface
`

## Key Performance Metrics
- Validation Accuracy: 98.5%
- Inference Time: <1 second
- Model Size: ~100MB (ResNet50 + custom head)
- Training Data: 10K+ MRI images
- Binary Classification: Tumor / No Tumor

## Architecture Patterns
- Transfer Learning: Leverage ImageNet pretrained weights
- Progressive Unfreezing: Two-phase training (head -> fine-tune)
- Async API: FastAPI for concurrent inference requests
- Model Versioning: Checkpoint saving via ModelCheckpoint callback

## Files Structure
`
brain-tumor-resnet50-ai/
├── docs/
│   ├── architecture.md     # This file
│   ├── model.md            # Model architecture details
├── backend/
│   ├── app.py              # FastAPI application
│   ├── model_loader.py     # Model loading utilities
│   ├── utils.py            # Image preprocessing
│   └── saved_model/        # Trained model (.h5)
├── training/
│   ├── train_resnet.py     # Training pipeline
│   └── config.py           # Hyperparameters
└── frontend/
    └── (Next.js app)
`
