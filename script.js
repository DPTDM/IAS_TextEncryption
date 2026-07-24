function encrypt() {
  let text = document.getElementById("plainInput").value;
  let output = document.getElementById("cipher");


  output.innerHTML = "";

  let step1 = text.split("")
    .map(c => String.fromCharCode(c.charCodeAt(0) + 3))
    .join("");

  let step2 = step1.slice(2) + step1.slice(0, 2);

  let finalCipher = step2.split("")
    .map(c => String.fromCharCode(c.charCodeAt(0) + 1))
    .join("");

  setTimeout(() => {
    output.innerHTML += "<p>Step 1 (+3): " + step1 + "</p>";
  }, 500);

  setTimeout(() => {
    output.innerHTML += "<p>Step 2 (rotate left 2): " + step2 + "</p>";
  }, 1000);

  setTimeout(() => {
    output.innerHTML += "<p>Step 3 (+1): " + finalCipher + "</p>";
  }, 1500);

  setTimeout(() => {
    output.innerHTML += "<p><strong>Final Ciphertext:</strong> " + finalCipher + "</p>";
  }, 2000);
}

function decrypt() {
  let text = document.getElementById("cipherInput").value;
  let output = document.getElementById("plain");

  output.innerHTML = "";

  let step1 = text.split("")
    .map(c => String.fromCharCode(c.charCodeAt(0) - 1))
    .join("");

  let step2 = step1.slice(-2) + step1.slice(0, -2);

  let finalPlain = step2.split("")
    .map(c => String.fromCharCode(c.charCodeAt(0) - 3))
    .join("");

  setTimeout(() => {
    output.innerHTML += "<p>Step 1 (-1): " + step1 + "</p>";
  }, 500);

  setTimeout(() => {
    output.innerHTML += "<p>Step 2 (rotate right 2): " + step2 + "</p>";
  }, 1000);

  setTimeout(() => {
    output.innerHTML += "<p>Step 3 (-3): " + finalPlain + "</p>";
  }, 1500);

  setTimeout(() => {
    output.innerHTML += "<p><strong>Final Plaintext:</strong> " + finalPlain + "</p>";
  }, 2000);
}
