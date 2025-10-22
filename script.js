let emoijContiner = document.getElementById("emoji-container");
let inputEl = document.getElementById("emoji-input");
let addBtnEnd = document.getElementById("emoji-btn-end");
let addBtnBegin = document.getElementById("emoji-btn-begin");
let removeBtnEnd = document.getElementById("emoji-btn-remove-end");
let removeBtnBegin = document.getElementById("emoji-btn-remove-begin");

const emojis = [];

// this is a method 1
function renderEmoji() {
  emoijContiner.innerHTML = "";
  for (let i = 0; i < emojis.length; i++) {
    const emoji = document.createElement("span");
    emoji.textContent = emojis[i];
    emoijContiner.append(emoji);
  }
}

// this is method 2
/* function renderEmoji() {
  // check if a <span> already exists inside the container
  let emojiSpan = emoijContiner.querySelector("span");

  if (!emojiSpan) {
    // if not found, create it
    emojiSpan = document.createElement("span");
    emoijContiner.appendChild(emojiSpan);
  }

  // clear the previous emojis inside the span
  emojiSpan.textContent = "";

  // add all emojis to that same span
  for (let i = 0; i < emojis.length; i++) {
    emojiSpan.textContent += emojis[i];
  }

  // anthor way to add all emoijs to that same span (for better perfromace)
  emojiSpan.textContent = emojis.join("");

  emoijContiner.appendChild(emojiSpan);
} */

addBtnEnd.addEventListener("click", () => {
  if (inputEl.value) {
    emojis.push(inputEl.value);
    inputEl.value = "";
    renderEmoji();
  }
});

addBtnBegin.addEventListener("click", () => {
  if (inputEl.value) {
    emojis.unshift(inputEl.value);
    inputEl.value = "";
    renderEmoji();
  }
});

removeBtnEnd.addEventListener("click", () => {
  if (emojis.length) {
    emojis.pop();
    renderEmoji();
  }
});

removeBtnBegin.addEventListener("click", () => {
  if (emojis.length) {
    emojis.shift();
    renderEmoji();
  }
});
