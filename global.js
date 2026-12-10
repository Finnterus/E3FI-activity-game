function openPopup(id) {
    document.getElementById(id).style.display = "flex";
}

function closePopup(id) {
    document.getElementById(id).style.display = "none";
}

document.addEventListener("keydown", function (event) {
    if (event.ctrlKey && event.key === "a") {
        event.preventDefault();
        openPopup("credits-popup");
    }
});
