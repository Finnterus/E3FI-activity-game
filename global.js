function openPopup(id) {
    document.getElementById(id).style.display = "block";
}

function closePopup(id) {
    document.getElementById(id).style.display = "none";
}

document.addEventListener("keydown", function (event) {
    if (event.ctrlKey && event.key === "a" && document.getElementById("credits-popup")) {
        event.preventDefault();
        openPopup("credits-popup");
    }
});
