const uploadArea = document.getElementById("uploadArea");
const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const gallery = document.getElementById("gallery");
const totalImages = document.getElementById("totalImages");
const totalSize = document.getElementById("totalSize");
const clearAll = document.getElementById("clearAll");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalInfo = document.getElementById("modalInfo");
const closeModal = document.getElementById("closeModal");

let count = 0;
let sizeSum = 0;

browseBtn.onclick = () => fileInput.click();

fileInput.onchange = e => handleFiles(e.target.files);

uploadArea.ondragover = e => {
    e.preventDefault();
    uploadArea.classList.add("drag");
};

uploadArea.ondragleave = () => uploadArea.classList.remove("drag");

uploadArea.ondrop = e => {
    e.preventDefault();
    uploadArea.classList.remove("drag");
    handleFiles(e.dataTransfer.files);
};

function handleFiles(files) {
    [...files].forEach(file => {
        if (!file.type.startsWith("image")) return;

        const reader = new FileReader();
        reader.onload = e => createImage(e.target.result, file);
        reader.readAsDataURL(file);

        count++;
        sizeSum += file.size;
    });

    updateStats();
}

function createImage(src, file) {
    const div = document.createElement("div");
    div.className = "photo";

    const img = document.createElement("img");
    img.src = src;

    const span = document.createElement("span");
    span.textContent = file.name;

    div.append(img, span);
    gallery.appendChild(div);

    div.onclick = () => {
        modal.classList.add("active");
        modalImg.src = src;
        modalInfo.innerHTML = `
            <strong>${file.name}</strong><br>
            Tamaño: ${(file.size / 1024).toFixed(1)} KB
        `;
    };
}

function updateStats() {
    totalImages.textContent = count;
    totalSize.textContent = (sizeSum / 1024).toFixed(1) + " KB";
}

closeModal.onclick = () => modal.classList.remove("active");
modal.onclick = e => e.target === modal && modal.classList.remove("active");

clearAll.onclick = () => {
    gallery.innerHTML = "";
    count = 0;
    sizeSum = 0;
    updateStats();
};
