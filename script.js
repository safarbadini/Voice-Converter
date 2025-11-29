const speakButton = document.getElementById("speak");
const textInput = document.getElementById("text");
const voiceSelect = document.getElementById("voiceSelect");

let voices = [];

function loadVoices() {
  voices = window.speechSynthesis.getVoices();

  if (voices.length === 0) {
    setTimeout(loadVoices, 500);
    return;
  }

  voiceSelect.innerHTML = "";

  voices.forEach((voice, index) => {
    const option = document.createElement("option");
    option.textContent = `${voice.name} (${voice.lang})`;
    option.value = index;
    voiceSelect.appendChild(option);
  });
}

window.speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

speakButton.addEventListener("click", () => {
  const text = textInput.value.trim();
  if (!text) {
    alert("Please enter some text so I can speak.");
    return;
  }

  const speech = new SpeechSynthesisUtterance(text);

  const selectedVoice = voices[voiceSelect.value];
  if (selectedVoice) {
    speech.voice = selectedVoice;
  }

  window.speechSynthesis.cancel(); 
  window.speechSynthesis.speak(speech);
});
