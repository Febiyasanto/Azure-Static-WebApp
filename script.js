
function generateText() {
    let text = document.getElementById("userText").value;
    let size = document.getElementById("fontSize").value;
    let color = document.getElementById("textColor").value;
    let bg = document.getElementById("bgColor").value;

    let output = document.getElementById("output");

    output.innerText = text;
    output.style.fontSize = size;
    output.style.color = color;
    output.style.backgroundColor = bg;
}
