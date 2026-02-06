function previewImage(event) {
    const image = document.getElementById("preview");
    const file = event.target.files[0];

    if (file) {
        image.src = URL.createObjectURL(file);
        image.style.display = "block";
    }
}
