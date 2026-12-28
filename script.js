const btn = document.getElementById("greet-btn");
const msg = document.getElementById("message");

if (btn && msg) {
  btn.addEventListener("click", () => {
    msg.textContent = "ሰላም! ጃቫስክሪፕት በትክክል እየሰራ ነው።";
  });
}
