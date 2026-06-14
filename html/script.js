async function submitAnswer() {
  const question =
    document.getElementById(
      "questionSelect"
    ).value;

  const answer =
    document.getElementById(
      "answer"
    ).value;

  if (!answer) {
    alert("Please enter an answer");
    return;
  }

  document.getElementById(
    "result"
  ).innerHTML =
    "⏳ Evaluating...";

  const response =
    await fetch("/api/evaluate", {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json"
      },
      body: JSON.stringify({
        question,
        answer
      })
    });

  const data =
    await response.json();

  document.getElementById(
    "result"
  ).innerHTML =
    data.feedback;
}

function startVoice() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert(
      "Speech Recognition not supported"
    );
    return;
  }

  const recognition =
    new SpeechRecognition();

  recognition.start();

  recognition.onresult =
    function (event) {
      document.getElementById(
        "answer"
      ).value =
        event.results[0][0].transcript;
    };
}