const quotes = [
  "Believe you can and you're halfway there.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Success is not for the lazy.",
  "Your only limit is your mind.",
  "Push yourself, because no one else is going to do it for you.",
  "Dream it. Wish it. Do it.",
  "Stay positive, work hard, make it happen."
];

const quoteElement = document.getElementById('quote');
const button = document.getElementById('generate-btn');

button.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteElement.textContent = quotes[randomIndex];
});
