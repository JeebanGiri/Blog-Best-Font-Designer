// Copy Font Name
function copyText(font) {
  navigator.clipboard.writeText(font);

  alert(font + " copied! You can now use it in your design.");
}

// Check Font Preview and Analysis

const input = document.getElementById("textInput");
const text = input.value || "The quick brown fox jumps over the lazy dog.";
const previews = document.querySelectorAll(".font-preview");

input.addEventListener("input", function () {
  const text = input.value;

  previews.forEach((preview) => (preview.textContent = text));
});
input.dispatchEvent(new Event("input"));
