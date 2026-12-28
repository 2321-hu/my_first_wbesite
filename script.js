const btn = document.getElementById("greet-btn");
const msg = document.getElementById("message");

if (btn && msg) {
  btn.addEventListener("click", () => {
    msg.textContent = "ሰላም! የለመጻፍ ፈልጊነበር ድረ-ገጽ እንኳን ደህና መጡ።";
    msg.style.color = "#0f5132";
    msg.style.fontWeight = "bold";
  });
}
