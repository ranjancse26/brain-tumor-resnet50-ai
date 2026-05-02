import os
import shutil
import random
from config import *

SOURCE = f"{DATASET_PATH}/train"
DEST = f"{DATASET_PATH}/val"
SPLIT = 0.2  # 20% validation

for cls in ["yes", "no"]:
    src_dir = os.path.join(SOURCE, cls)
    dest_dir = os.path.join(DEST, cls)

    os.makedirs(dest_dir, exist_ok=True)

    images = os.listdir(src_dir)
    random.shuffle(images)

    split_size = int(len(images) * SPLIT)

    for img in images[:split_size]:
        shutil.move(
            os.path.join(src_dir, img),
            os.path.join(dest_dir, img)
        )

print("Validation split created")