document.getElementById("sendBtn").addEventListener("click", sendMessage);
function addMessage(who, text) {
  const box = document.getElementById("messages");
  const div = document.createElement("div");
  div.className = who === "user" ? "user-msg" : "bot-msg";
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}
async function sendMessage() {
  const input = document.getElementById("userInput");
  const msg = input.value.trim();
  if (!msg) return;
  addMessage("user", msg);
  input.value = "";
  try {
    const res = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });
    const data = await res.json();
    addMessage("bot", data.reply);
  } catch (e) {
    addMessage("bot", "Error al conectar con el servidor.");
  }
}