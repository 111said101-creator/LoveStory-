function unlock() {
  const password = document.getElementById("password").value;
  if (password === "1234") {
    document.getElementById("content").classList.remove("hidden");
  } else {
    alert("Wrong Code 😢");
  }
}

function nextMessage() {
  document.getElementById("extraMessage").innerText =
    "I love you more every single day ❤️";
}