
// ===================================
// ADMIN - PROJECT MEDIA PREVIEW
// ===================================

// 1. IMAGE PREVIEW

const imageInput = document.getElementById("projectImage");
const imagePreview = document.getElementById("imagePreview");

imageInput.addEventListener("change", function () {

    imagePreview.innerHTML = "";

    const file = this.files[0];

    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    const img = document.createElement("img");

    img.src = imageURL;
    img.alt = "Project Preview";

    imagePreview.appendChild(img);

});


// 2. PROJECT FILES PREVIEW

const filesInput = document.getElementById("projectFiles");
const filesPreview = document.getElementById("filesPreview");

let selectedFiles = new DataTransfer();

filesInput.addEventListener("change", function () {

    Array.from(this.files).forEach(file => {
        selectedFiles.items.add(file);
    });

    this.files = selectedFiles.files;

    displayFiles();

});


// 3. DISPLAY SELECTED FILES

function displayFiles() {

    filesPreview.innerHTML = "";

    Array.from(selectedFiles.files).forEach((file, index) => {

        const fileItem = document.createElement("div");

        fileItem.className = "file-preview-item";

        const fileName = document.createElement("span");
        fileName.textContent = file.name;

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {

            const updatedFiles = new DataTransfer();

            Array.from(selectedFiles.files).forEach((item, i) => {

                if (i !== index) {
                    updatedFiles.items.add(item);
                }

            });

            selectedFiles = updatedFiles;
            filesInput.files = selectedFiles.files;

            displayFiles();

        });

        fileItem.appendChild(fileName);
        fileItem.appendChild(removeButton);

        filesPreview.appendChild(fileItem);

    });

}
