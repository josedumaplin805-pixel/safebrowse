// Shared JavaScript: mobile navigation and the ten-question knowledge quiz.
document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const quizForm = document.getElementById("cyber-quiz");
  if (!quizForm) return;

  const correctAnswers = ["b", "c", "a", "d", "b", "c", "d", "a", "c", "b"];
  const explanations = [
    "Malware is software designed to cause harm, disrupt devices, access information, or perform other unwanted actions.",
    "Check who sent the link and verify where it leads. If unsure, visit the official website or app directly.",
    "Phishing uses deceptive messages or websites to trick people into revealing sensitive information or taking unsafe actions.",
    "Ransomware can lock or encrypt files and demand payment in exchange for a promise to restore access.",
    "Official app stores and trusted sources reduce the risk of downloading modified or malicious software.",
    "Updates often include security fixes that help protect devices and applications from known weaknesses.",
    "Long, unique passwords make it harder for one exposed password to put several accounts at risk.",
    "Multi-factor authentication adds another verification step beyond a password.",
    "Do not pay or share information in response to an unexpected prize request. Verify the claim independently.",
    "A backup gives you another copy of important files if the original files are lost, damaged, or inaccessible."
  ];

  const resultsPanel = document.getElementById("quiz-results");
  const scoreNumber = document.getElementById("score-number");
  const scoreMessage = document.getElementById("score-message");
  const answerReview = document.getElementById("answer-review");
  const errorMessage = document.getElementById("quiz-error");
  const retryButton = document.getElementById("retry-quiz");

  quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedAnswers = correctAnswers.map(function (_, index) {
      const selected = quizForm.querySelector('input[name="q' + index + '"]:checked');
      return selected ? selected.value : null;
    });

    if (selectedAnswers.some(function (answer) { return answer === null; })) {
      errorMessage.hidden = false;
      const firstUnanswered = selectedAnswers.findIndex(function (answer) { return answer === null; });
      const firstQuestion = quizForm.querySelector('[data-question="' + firstUnanswered + '"]');
      if (firstQuestion) firstQuestion.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    errorMessage.hidden = true;
    let score = 0;
    answerReview.innerHTML = "";

    selectedAnswers.forEach(function (answer, index) {
      const isCorrect = answer === correctAnswers[index];
      if (isCorrect) score += 1;

      const questionTitle = quizForm.querySelector('[data-question="' + index + '"] legend').textContent.trim();
      const selectedLabel = quizForm.querySelector('input[name="q' + index + '"][value="' + answer + '"]').parentElement.textContent.trim();
      const correctLabel = quizForm.querySelector('input[name="q' + index + '"][value="' + correctAnswers[index] + '"]').parentElement.textContent.trim();

      const reviewItem = document.createElement("div");
      reviewItem.className = "review-item " + (isCorrect ? "correct" : "incorrect");

      const resultTitle = document.createElement("b");
      resultTitle.textContent = (isCorrect ? "Correct" : "Not quite") + " — " + questionTitle;

      const answerText = document.createElement("p");
      answerText.textContent = "Your answer: " + selectedLabel + (isCorrect ? "" : " | Correct answer: " + correctLabel);

      const explanationText = document.createElement("p");
      explanationText.textContent = explanations[index];

      reviewItem.append(resultTitle, answerText, explanationText);
      answerReview.appendChild(reviewItem);
    });

    scoreNumber.textContent = score + "/10";
    if (score === 10) {
      scoreMessage.textContent = "Excellent! You have strong cybersecurity awareness.";
    } else if (score >= 7) {
      scoreMessage.textContent = "Great work! Review the explanations to strengthen your knowledge.";
    } else if (score >= 5) {
      scoreMessage.textContent = "Good start. Keep learning and practicing safer online habits.";
    } else {
      scoreMessage.textContent = "Keep practicing. Revisit the safety guide and try again.";
    }

    resultsPanel.hidden = false;
    resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  quizForm.addEventListener("reset", function () {
    errorMessage.hidden = true;
    resultsPanel.hidden = true;
    answerReview.innerHTML = "";
  });

  retryButton.addEventListener("click", function () {
    quizForm.reset();
    quizForm.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
