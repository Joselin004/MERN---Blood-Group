from PIL import Image
import os

# Define the folder where your images are stored (modify if needed)
image_folder = 'C:\\Users\\Dinesh\\Desktop\\EE Project\\Blood-Group-Detection\\Blood-Group-Detection\\input_images'
save_folder = 'C:\\Users\\Dinesh\\Desktop\\EE Project\\Blood-Group-Detection\\Blood-Group-Detection\\output_images'

# Check if input folder exists, and if not, raise an error
if not os.path.exists(image_folder):
    raise FileNotFoundError(f"The input folder does not exist: {image_folder}")

# Create the save folder if it doesn't exist
if not os.path.exists(save_folder):
    os.makedirs(save_folder)

# Loop through the images in the image_folder
for idx, file_name in enumerate(os.listdir(image_folder)):
    # Make sure we are only processing image files (jpg, png, etc.)
    if file_name.endswith(('.jpg', '.png', '.jpeg')):
        # Load the image
        img = Image.open(os.path.join(image_folder, file_name))

        # Save it with a new name in the output folder
        new_file_name = f'processed_image_{idx}.jpg'
        img.save(os.path.join(save_folder, new_file_name))

        print(f'Saved {new_file_name}')
