// API key is handled by the backend server
    const userInput = document.getElementById("userInput");
    const chatMessages = document.getElementById("chatMessages");
    const sendButton = document.getElementById("sendButton");
    let flag = 0;

    // Add message to the chat
    function addMessage(content, sender) {
      const messageDiv = document.createElement("div");
      messageDiv.classList.add("message", sender);
      messageDiv.textContent = content;
      chatMessages.appendChild(messageDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight; // Scroll to the bottom
    }

    // Send message
    sendButton.addEventListener("click", async() => {
      const userMessage = userInput.value.trim();
      if (userMessage === "") return;

      addMessage(userMessage, "user");
      userInput.value = "";

      // Simulate loading
      addMessage("Typing...", "bot");

      if(flag==0){
        chatMessages.lastChild.textContent = "Hello welcome to Better Me! I\'m Better Bot ready to help!";
        flag=1;
        return;
      }

      try {
        console.log("Sending message to backend:", userMessage);
        const response = await fetch("http://localhost:4000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ userMessage })
        });

        if (!response.ok) {
            throw new Error("Error with backend request");
        }

        const data = await response.json();

        // Replace "Typing..." with the bot's reply
        chatMessages.lastChild.textContent = data.reply;
      } catch (error) {
        chatMessages.lastChild.textContent = "Error: Unable to fetch response.";
        console.error(error);
      }
    });

    // Send message on Enter key press
    userInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") sendButton.click();
    });