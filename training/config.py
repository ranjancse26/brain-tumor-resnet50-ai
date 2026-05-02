from pathlib import Path

# Base paths (robust regardless of current working directory)
BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent

# Data / model paths
DATASET_PATH = PROJECT_ROOT / "dataset"
MODEL_PATH = PROJECT_ROOT / "backend" / "saved_model" / "resnet50_model.h5"

# Training hyperparameters
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 10
SEED = 42

# Optimizer / schedule
INITIAL_LR = 1e-4
FINE_TUNE_LR = 1e-5

# Fine-tuning controls
FINE_TUNE_LAST_N_LAYERS = 30
FINE_TUNE_EPOCHS = 5

# Callback controls
EARLY_STOPPING_PATIENCE = 4
REDUCE_LR_PATIENCE = 2
REDUCE_LR_FACTOR = 0.2
MIN_LR = 1e-7
