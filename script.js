const colorPickerBtn = document.querySelector("#color-picker");
const colorList = document.querySelector(".all-colors");
const clearAll = document.querySelector(".clear-all");
const pickedColors = JSON.parse(localStorage.getItem("picked-colors")) || [];

// Function to copy color
const copyColor = elem => {
    navigator.clipboard.writeText(elem.dataset.color);
    elem.innerText = "Copied!";
    setTimeout(() => elem.innerText = elem.dataset.color, 1000);
};

// Function to display picked colors
const showColors = () => {
    if (!pickedColors.length) {
        document.querySelector(".picked-colors").classList.add("hide");
        return; // return if there are no picked colors
    }

    colorList.innerHTML = pickedColors.map(color => `
    <li class="color">
      <span class="rect" style="background: ${color}; border: 1px solid ${color === "#ffffff" ? "#ccc" : color}"></span>
      <span class="value" data-color="${color}">${color}</span>
    </li>
  `).join("");

    document.querySelector(".picked-colors").classList.remove("hide");

    // Add event listeners to copy color on click
    document.querySelectorAll(".color .value").forEach(span => {
        span.addEventListener("click", e => copyColor(e.currentTarget));
    });
};

showColors();

// Activate EyeDropper
function activateEyeDropper() {
    document.body.style.display = "none";
    setTimeout(async () => {
        try {
            const eyeDropper = new EyeDropper();
            const { sRGBHex } = await eyeDropper.open();
            navigator.clipboard.writeText(sRGBHex);

            if (!pickedColors.includes(sRGBHex)) {
                pickedColors.push(sRGBHex);
                localStorage.setItem("picked-colors", JSON.stringify(pickedColors));
                showColors();
            }
        } catch (err) {
            console.log("failed to copy the color code ");
        }
        document.body.style.display = "block";
    }, 10)

}

// Clear all colors
const clearAllColors = () => {
    pickedColors.length = 0;
    localStorage.setItem("picked-colors", JSON.stringify(pickedColors));
    document.querySelector(".picked-colors").classList.add("hide");
};

clearAll.addEventListener("click", clearAllColors);
colorPickerBtn.addEventListener("click", activateEyeDropper);
