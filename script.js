// File select hote hi naam dikhane wala logic
document.getElementById('imageInput').addEventListener('change', function(e) {
    const fileName = e.target.files[0]?.name;
    const fileInfo = document.getElementById('fileInfo');
    const fileNameDisplay = document.getElementById('fileNameDisplay');

    if (fileName) {
        fileNameDisplay.textContent = fileName;
        fileInfo.style.display = 'block'; 
    } else {
        fileInfo.style.display = 'none';
    }
});

async function removeBg() {
    const fileInput = document.getElementById("imageInput");
    const resultImage = document.getElementById("resultImage");
    const downloadBtn = document.getElementById("downloadBtn");

    if (!fileInput.files.length) {
        alert("Ulte dimaag se sochna band karo aur pehle image select karo! (pagal)");
        return;
    }

    // Processing state
    const btn = document.querySelector('button');
    btn.textContent = "Processing...";
    btn.disabled = true;

    const formData = new FormData();
    formData.append("image_file", fileInput.files[0]);
    formData.append("size", "auto");

    const API_KEY = "1qVaTL5RRqfgxx8pms62tQK3"; //

    try {
        const response = await fetch("https://api.remove.bg/v1.0/removebg", {
            method: "POST",
            headers: { "X-Api-Key": API_KEY },
            body: formData
        });

        if (!response.ok) throw new Error("Upload failed!");

        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        resultImage.src = url;
        downloadBtn.href = url;
        downloadBtn.style.display = "block";

    } catch (error) {
        alert(error.message);
    } finally {
        btn.textContent = "Remove Background";
        btn.disabled = false;
    }
}

// Ye naya function hai: Download ke baad sab clear karne ke liye
document.getElementById('downloadBtn').addEventListener('click', function() {
    // 1 second wait karenge taaki download start ho jaye, phir UI reset karenge
    setTimeout(() => {
        document.getElementById('imageInput').value = ""; // Input clear
        document.getElementById('resultImage').src = ""; // Image remove
        document.getElementById('fileInfo').style.display = 'none'; // Name remove
        this.style.display = "none"; // Download button hide
        // alert("Downloaded! UI has been reset for next image.");
    }, 1000);
});