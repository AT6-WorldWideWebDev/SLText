const socket = new WebSocket("wss://YOUR-SERVER-URL");

const messagesDiv = document.getElementById("messages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

sendBtn.onclick = () => {
    if (input.value.trim() !== "") {
        socket.send(input.value);
        input.value = "";
    }
};

socket.onmessage = (event) => {
    const msg = document.createElement("div");
    msg.textContent = event.data;
    messagesDiv.appendChild(msg);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
};
