from pathlib import Path

import tensorflow as tf


def load_model():
    model_path = Path(__file__).resolve().parent / "saved_model" / "resnet50_model.h5"
    return tf.keras.models.load_model(str(model_path))
