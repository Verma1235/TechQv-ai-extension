const logo = chrome.runtime?.getURL("img/icon.png") || "../img/icon.png";
const logo2 = chrome.runtime?.getURL("img/user.png") || "../img/user.png";
document.body.insertAdjacentHTML(
    "beforeend",
    `
    ${chrome.runtime?.getURL("css/style.css") ? "" : "<link  href='../css/style.css' type='text/css' rel='stylesheet' /> "}
<div id="ai_container">
    <div id="ai_header">
        <div class="left">
            <img src="${logo}" width="35">
            <span>TechQv AI</span>
        </div>
        <button id="close_ai">✕</button>
    </div>
<div id="chat_screen">
    <!-- AI Message -->
    <div class="message ai">
        <img class="avatar" src="${logo}" alt="AI">
        <div class="bubble">
            Hi there 👋, welcome to <b>TechQv AI</b>. How can I help you today?
        </div>
    </div>
    <!-- User Message -->
 <!--   <div class="message user">
        <div class="bubble">
            Hello
        </div>
        <img class="avatar" src="${logo2}" alt="User">
    </div> -->
</div>
    <div id="chat_input">
        <textarea
        id="prompt"
        placeholder="Ask anything..."
        ></textarea>
        <button id="send">➜</button>
    </div>
</div>
<button id="TechQv_Ai_toggle">
<img src="${logo}" width="28">
<span>TechQv AI</span>
</button>
`
);

const container = document.querySelector("#ai_container");
const toggle = document.querySelector("#TechQv_Ai_toggle");
const close = document.querySelector("#close_ai");

toggle.onclick = () => {
    container.classList.add("open");
    toggle.classList.add("hide");
};

close.onclick = () => {
    container.classList.remove("open");
    toggle.classList.remove("hide");

};


const chatScreen = document.getElementById("chat_screen");
const userPrompt = document.getElementById("prompt");

const send = document.querySelector("#send");

const isEmpty = (value) => {

    if (value === null || value === undefined) {
        return true;
    }

    switch (typeof value) {

        case "string":
            return value.trim().length === 0;

        case "number":
            return Number.isNaN(value);

        case "boolean":
            return false;

        case "bigint":
            return false;

        case "symbol":
            return false;

        case "function":
            return false;

        case "object":

            if (Array.isArray(value)) {
                return value.length === 0;
            }

            if (value instanceof Map || value instanceof Set) {
                return value.size === 0;
            }

            if (value instanceof Date) {
                return Number.isNaN(value.getTime());
            }

            return Object.keys(value).length === 0;

        default:
            return true;
    }

};






send.addEventListener("click", sendMessage);

userPrompt.addEventListener("keydown", (e) => {

    // Enter => Send
    if (e.key === "Enter" && !e.shiftKey) {

        e.preventDefault(); // Prevent new line

        sendMessage();
    }

    // Shift + Enter => New line (default behavior)
});

function sendMessage() {

    if (isEmpty(userPrompt.value)) return;

    chatScreen.insertAdjacentHTML(
        "beforeend",
        `
        <div class="message user">
            <div class="bubble">
                ${userPrompt.value}
            </div>
            <img class="avatar" src="${logo2}" alt="User">
        </div>
        `
    );

    userPrompt.value = "";

    chatScreen.scrollTo({
        top: chatScreen.scrollHeight,
        behavior: "smooth"
    });

}




const loadingId = `loading_${Date.now()}`;

chatScreen.insertAdjacentHTML(
    "beforeend",
    `
    <div class="message ai" id="${loadingId}">
        <img class="avatar" src="${logo}" alt="AI">
        <div class="bubble typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    </div>
    `
);

chatScreen.scrollTo({
    top: chatScreen.scrollHeight,
    behavior: "smooth"
});



// const response = "Hello 👋 How can I help you?";


// document.querySelector(`#${loadingId} .bubble`).innerHTML = response;

// document.querySelector(`#${loadingId} .bubble`).classList.remove("typing");