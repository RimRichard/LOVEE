const messages = [
    "Khó thặc á chớ",
    "Ơ kìa",
    "ơ kìa😳",
    "Nghĩ lại chút đi 🥺",
    "Bùn thiệt luôn đó😞",
    "Nàooo, 💔",
    "đùa, chớ ai mà nỡ",
    "oh no",
    "Ô lô ấn đến đây rồi sao💔",
    "Nah đùa á, say yesssss iii"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}
