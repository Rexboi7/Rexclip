let video = document.getElementById("video");
let input = document.getElementById("videoInput");

input.onchange = function () {
    let file = input.files[0];
    video.src = URL.createObjectURL(file);
};

function applyPrompt() {
    let text = document.getElementById("prompt").value.toLowerCase();

    if (text.includes("fast")) {
        video.playbackRate = 1.5;
    }

    if (text.includes("slow")) {
        video.playbackRate = 0.5;
    }

    if (text.includes("normal")) {
        video.playbackRate = 1;
    }

    alert("Prompt applied: " + text);
}