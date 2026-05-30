const chatContainer =
  document.getElementById("chatContainer");

const messageInput =
  document.getElementById("messageInput");

const sendBtn =
  document.getElementById("sendBtn");

const themeBtn =
  document.getElementById("themeBtn");

function addMessage(text, type) {
  const div = document.createElement("div");

  div.classList.add("message");
  div.classList.add(type);

  div.innerText = text;

  chatContainer.appendChild(div);

  chatContainer.scrollTop =
    chatContainer.scrollHeight;
}

function sendMessage() {
  const text = messageInput.value.trim();

  if (!text) return;

  addMessage(text, "sent");

  messageInput.value = "";

  setTimeout(() => {
    addMessage(
      "This is an automatic reply.",
      "received"
    );
  }, 1000);
}

sendBtn.addEventListener(
  "click",
  sendMessage
);

messageInput.addEventListener(
  "keydown",
  (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  }
);

themeBtn.addEventListener(
  "click",
  () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
  }
);