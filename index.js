const adviceId = document.querySelector(".advice-id");
const adviceText = document.querySelector(".advice-text");
const quoteButton = document.querySelector(".quote-button");

const API_URL = "https://api.adviceslip.com/advice";

async function getAdvice() {
  try {
    const response = await fetch(`${API_URL}?t=${Date.now()}`);

    if (!response.ok) {
      throw new Error("Failed to fetch advice");
    }

    const data = await response.json();

    adviceId.textContent = `ADVICE #${data.slip.id}`;
    adviceText.textContent = `"${data.slip.advice}"`;
  } catch (error) {
    console.error("Error fetching advice:", error);
    adviceText.textContent = '"Could not fetch advice. Please try again."';
  }
}

quoteButton.addEventListener("click", getAdvice);

getAdvice();
