const button = document.getElementById("showBtn");
const extraInfo = document.getElementById("extraInfo");

button.addEventListener("click", function() {
    if (extraInfo.hidden) {
        extraInfo.hidden = false;
        button.textContent = "Show Less";
    } else {
        extraInfo.hidden = true;
        button.textContent = "Show More";
    }
});
