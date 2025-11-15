const umbrellaColors = [
  {
    name: "Blue",
    value: "#00B4D8",
    bgColor: "#E0F4F8",
    image: "asserts/Blue umbrella.png",
  },
  {
    name: "Pink",
    value: "#D91A7A",
    bgColor: "#FCE8F3",
    image: "asserts/Pink umbrella.png",
  },
  {
    name: "Yellow",
    value: "#FFD93D",
    bgColor: "#FFF9E5",
    image: "asserts/Yellow umbrella.png",
  },
];

let selectedColor = umbrellaColors[0];
let uploadedLogo = null;
let isLoading = false;

const app = document.getElementById("app");
const umbrellaImage = document.getElementById("umbrella-image");
const logoPreview = document.getElementById("logo-preview");
const loader = document.getElementById("loader");
const colorSelector = document.querySelector(".color-selector");
const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");

function init() {
  renderColorButtons();
  setActiveColor(selectedColor);
  setupEventListeners();
}

function renderColorButtons() {
  colorSelector.innerHTML = umbrellaColors
    .map(
      (color) => `
        <button 
          class="color-btn ${
            selectedColor.name === color.name ? "selected" : ""
          }" 
          style="background: ${color.value}" 
          data-color='${JSON.stringify(color)}'
        ></button>
      `
    )
    .join("");
}

function setupEventListeners() {
  colorSelector.addEventListener("click", (e) => {
    const colorBtn = e.target.closest(".color-btn");
    if (!colorBtn) return;

    const color = JSON.parse(colorBtn.dataset.color);
    setActiveColor(color);
  });

  fileInput.addEventListener("change", handleLogoUpload);
  uploadBtn.addEventListener("click", () => fileInput.click());
}

function setActiveColor(color) {
  selectedColor = color;
  document.querySelector(".app-container").style.background = color.bgColor;
  umbrellaImage.src = color.image;
  uploadBtn.style.background = color.value;

  document.querySelectorAll(".color-btn").forEach((btn) => {
    const btnColor = JSON.parse(btn.dataset.color);
    btn.classList.toggle("selected", btnColor.name === color.name);
  });
}

function handleLogoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    alert("File must be under 5MB");
    return;
  }

  if (!file.type.match(/image\/(png|jpeg|jpg)/)) {
    alert("Only PNG or JPG allowed");
    return;
  }
  isLoading = true;
  loader.style.display = "flex";
  logoPreview.style.display = "none";

  setTimeout(() => {
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedLogo = e.target.result;
      logoPreview.src = uploadedLogo;
      logoPreview.style.display = "block";
      loader.style.display = "none";
      isLoading = false;
    };
    reader.readAsDataURL(file);
  }, 1000);
}

document.addEventListener("DOMContentLoaded", init);
