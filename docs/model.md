# 1. High-Level Flow

```text
MRI Image → Resize + Normalize → ResNet50 (feature extractor) 
→ Custom Layers → Prediction (Tumor / No Tumor)
```

---

# 2. Data Pipeline (ImageDataGenerator)

```python
train_datagen = ImageDataGenerator(
    preprocessing_function=preprocess_input,
    rotation_range=15,
    zoom_range=0.1,
    horizontal_flip=True
)

val_datagen = ImageDataGenerator(preprocessing_function=preprocess_input)

train_gen = train_datagen.flow_from_directory(
    str(DATASET_PATH / "train"),
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode="binary",
    seed=SEED,
    shuffle=True
)

val_gen = val_datagen.flow_from_directory(
    str(DATASET_PATH / "val"),
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode="binary",
    seed=SEED,
    shuffle=False
)
```

### What’s happening:

* **preprocessing_function=preprocess_input**
  → ResNet50-specific preprocessing (normalize + standardize)
  → Converts to optimal input format for pretrained weights

* **augmentation (rotation, zoom, flip)**
  → Creates variations of MRI images
  → Prevents overfitting
  → Makes model robust

---

```python
.flow_from_directory(...)
```

* Reads images from:

  ```
  train/
    ├── yes/
    └── no/
  ```
* Automatically assigns:

  * `yes → 1`
  * `no → 0`

This is your **label generation**

---

# 🔹 3. ResNet50 Backbone (Core Intelligence)

```python
base_model = tf.keras.applications.ResNet50(
    weights="imagenet",
    include_top=False,
    input_shape=(IMG_SIZE, IMG_SIZE, 3)
)
```

### What this does:

* Loads **pretrained ResNet50**
* Trained on millions of images (ImageNet)
* Learns:

  * edges
  * shapes
  * textures

You are **reusing learned visual intelligence**

---

### include_top=False

* Removes original classification layer (1000 classes)
* Keeps only **feature extractor**

Output becomes:

```
Feature map (not final prediction)
```

---

# 🔹 4. Freezing Layers

```python
base_model.trainable = False
```

### Why?

* Prevents modifying pretrained weights
* Avoids overfitting (small dataset problem)
* Speeds up training

This is **transfer learning**

---

# 🔹 5. Custom Classification Head

```python
x = base_model.output
```

This is a **high-level feature representation** of MRI.

---

```python
x = GlobalAveragePooling2D()(x)
```

### Converts:

```
Feature map → single vector
```

Reduces parameters + prevents overfitting

---

```python
x = BatchNormalization()(x)
```

* Stabilizes training
* Speeds convergence

---

```python
x = Dense(128, activation='relu')(x)
```

* Learns **task-specific patterns**
* Example:

  * tumor shape
  * abnormal regions

---

```python
x = Dropout(0.5)(x)
```

* Randomly drops neurons
* Prevents overfitting

---

```python
output = Dense(1, activation='sigmoid')(x)
```

### Final output:

* Value between `0 → 1`

Interpretation:

* `> 0.5 → Tumor`
* `< 0.5 → No Tumor`

---

# 🔹 6. Model Compilation

```python
model.compile(
    optimizer=tf.keras.optimizers.Adam(INITIAL_LR),
    loss="binary_crossentropy",
    metrics=["accuracy"]
)
```

### Components:

### 🔸 Optimizer (Adam)

* Updates weights
* Learns efficiently

---

### 🔸 Loss (Binary Crossentropy)

Measures error:

* Correct prediction → low loss
* Wrong prediction → high loss

---

### 🔸 Accuracy

Tracks performance during training

---

# 🔹 7. Key Hyperparameters (from config.py)

```
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 10
SEED = 42
INITIAL_LR = 1e-4
FINE_TUNE_LR = 1e-5
FINE_TUNE_LAST_N_LAYERS = 30
FINE_TUNE_EPOCHS = 5
```

Training uses these configurable values for reproducibility and tuning.

See training/config.py for details.

---

# 🔹 8. Two-Phase Training & Fine-Tuning

### Phase 1: Train Classifier Head (Base Frozen)
```python
# Already frozen: base_model.trainable = False
model.fit(
    train_gen,
    validation_data=val_gen,
    epochs=EPOCHS,  # 10
    callbacks=callbacks
)
```

### Phase 2: Fine-Tune Top Layers
```python
base_model.trainable = True
for layer in base_model.layers[:-FINE_TUNE_LAST_N_LAYERS]:  # Freeze all but top 30
    layer.trainable = False

model.compile(
    optimizer=tf.keras.optimizers.Adam(FINE_TUNE_LR),  # 1e-5
    loss="binary_crossentropy",
    metrics=["accuracy"]
)

model.fit(
    train_gen,
    validation_data=val_gen,
    epochs=EPOCHS + FINE_TUNE_EPOCHS,  # 15
    initial_epoch=EPOCHS,
    callbacks=callbacks
)
```

### Callbacks:
```python
callbacks = [
    ModelCheckpoint(filepath=str(MODEL_PATH), monitor="val_accuracy", save_best_only=True),
    EarlyStopping(monitor="val_loss", patience=4, restore_best_weights=True),
    ReduceLROnPlateau(monitor="val_loss", factor=0.2, patience=2, min_lr=1e-7)
]
```

**MODEL_PATH**: `backend/saved_model/resnet50_model.h5`

* **Phase 1**: Fast training of custom head (lr=1e-4)
* **Phase 2**: Fine-tune top-30 ResNet layers (lr=1e-5, slower)
* **Callbacks**: Save best model, early stop, reduce LR on plateau

This progressive unfreezing prevents catastrophic forgetting while adapting to MRI domain.

---

# 🔹 9. Prediction Flow

```python
from tensorflow.keras.applications.resnet50 import preprocess_input
img = preprocess_input(image)  # Must use ResNet50 preprocess!
pred = model.predict(img)[0][0]
```

### Internally:

1. Image resized → `(IMG_SIZE, IMG_SIZE)` = (224,224)
2. ResNet50 preprocess_input (not simple [0,1])
3. Passed through:

   * ResNet50 → feature extraction
   * Dense layers → classification

**model.save(str(MODEL_PATH))** saves to `backend/saved_model/resnet50_model.h5`

Final eval: `model.evaluate(val_gen)` prints val_loss & val_acc.

---

### Output:

```python
if pred > 0.5:
    "Tumor"
else:
    "No Tumor"
```

---

# 10. What the Model Actually Learns

Not “tumor” directly.

It learns:

* texture irregularities
* intensity variations
* abnormal shapes

---

# Important Reality Check

The model:

* Does NOT understand biology
* Only detects **patterns correlated with tumors**

---

# Mental Model (Simple)

Think of it like:

```text
ResNet50 = Eyes (feature extractor)
Dense Layers = Brain (decision maker)
Sigmoid = Final decision (yes/no)
```

---