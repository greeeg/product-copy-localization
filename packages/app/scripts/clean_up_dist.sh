#!/bin/bash

FOLDER_PATH="./dist"

# Check if the folder exists
if [ ! -d "$FOLDER_PATH" ]; then
  echo "The folder '$FOLDER_PATH' does not exist."
  exit 1
fi

# Remove all direct files from the folder
find "$FOLDER_PATH" -maxdepth 1 -type f -exec rm -f {} \;

echo "All direct files have been removed from '$FOLDER_PATH'."
