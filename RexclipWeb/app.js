let clips = [];
let selected = null;

let player = document.getElementById("player");
let timeline = document.getElementById("timeline");

let startSlider = document.getElementById("start");
let endSlider = document.getElementById("end");

// ---------------- LOAD VIDEO ----------------
document.getElementById("videoInput").onchange = function () {
    let file = this.files[0];
    if (!file) return;

    let url = URL.createObjectURL(file);

    clips.push({
        name: file.name,
        url: url,
        speed: 1,
        start: 0,
        end: 1,
        effects: []
    });

    draw();
};

// ---------------- DRAW TIMELINE ----------------
function draw() {
    timeline.innerHTML = "";

    clips.forEach((c, i) => {
        let div = document.createElement("div");
        div.className = "clip" + (i === selected ? " selected" : "");

        div.innerText = `${c.name} (${c.speed}x)`;

        div.onclick = () => {
            selected = i;
            player.src = c.url;
            player.playbackRate = c.speed;

            startSlider.value = c.start * 100;
            endSlider.value = c.end * 100;

            draw();
        };

        timeline.appendChild(div);
    });
}

// ---------------- TRIM ----------------
startSlider.oninput = () => {
    if (selected === null) return;
    clips[selected].start = startSlider.value / 100;
};

endSlider.oninput = () => {
    if (selected === null) return;
    clips[selected].end = endSlider.value / 100;
};

// ---------------- SPLIT ----------------
function splitClip() {
    if (selected === null) return;

    let clip = clips[selected];

    let mid = (clip.start + clip.end) / 2;

    let first = { ...clip, end: mid };
    let second = { ...clip, start: mid };

    clips.splice(selected, 1, first, second);

    draw();
}

// ---------------- DELETE ----------------
function deleteClip() {
    if (selected === null) return;

    clips.splice(selected, 1);
    selected = null;

    draw();
}

// ---------------- AI ----------------
function applyAI() {
    if (selected === null) return;

    let text = document.getElementById("prompt").value.toLowerCase();
    let clip = clips[selected];

    clip.effects = [];

    if (text.includes("fast")) {
        clip.speed = 2;
    } else if (text.includes("slow")) {
        clip.speed = 0.5;
    } else {
        clip.speed = 1;
    }

    if (text.includes("meme")) {
        clip.effects.push("meme");
    }

    if (text.includes("zoom")) {
        clip.effects.push("zoom");
    }

    if (text.includes("cinematic")) {
        clip.effects.push("cinematic");
    }

    player.playbackRate = clip.speed;

    draw();
}