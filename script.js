const noButton = document.getElementById('no-button');

noButton.addEventListener('mouseover', () => {
    noButton.style.left = `${Math.random() * (window.innerWidth - 100)}px`;
    noButton.style.top = `${Math.random() * (window.innerHeight - 50)}px`;
});

noButton.addEventListener('click', () => {
    const tryAgainText = document.getElementById('try-again-text');
    tryAgainText.innerText = "Try again Bestie";
});
