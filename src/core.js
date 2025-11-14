export function print(text) {
    const out = document.getElementById("output");
    const line = document.createElement("div");
    line.textContent = "> " + text;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
}

export function clearOutput() {
    const out = document.getElementById("output");
    out.innerHTML = "";
}

export function bootSystem(onReady) {
    setTimeout(() => {
        document.getElementById("boot").style.display = "none";
        document.getElementById("console").style.display = "block";
        if (typeof onReady === "function") onReady();
    }, 1500);
}
