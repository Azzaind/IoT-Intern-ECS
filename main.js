const endpoint = "http://10.3.51.131";

function getDapurLed() {
  fetch(endpoint + "/dapur", {
        method: "GET"
  }).then(response => response.text()).then(result => {
    if (result === "ON") {
          ledDapur.style.backgroundColor = "tan";
  dapurLedImage.src = "./assets/led-off.png";
    } else {
          ledDapur.style.backgroundColor = "red";
  dapurLedImage.src = "./assets/led-on.png";
    }
  });
}

function getKamarLed() {
  fetch(endpoint + "/kamar", {
        method: "GET"
  }).then(response => response.text()).then(result => {
    if (result === "ON") {
          ledKamar.style.backgroundColor = "tan";
  kamarLedImage.src = "./assets/led-off.png";
    } else {
          ledKamar.style.backgroundColor = "red";
  kamarLedImage.src = "./assets/led-on.png";
    }
  });
}

function getTerasLed() {
  fetch(endpoint + "/teras", {
        method: "GET"
  }).then(response => response.text()).then(result => {
    if (result === "ON") {
          ledTeras.style.backgroundColor = "tan";
  terasLedImage.src = "./assets/led-off.png";
    } else {
          ledTeras.style.backgroundColor = "red";
  terasLedImage.src = "./assets/led-on.png";
    }
  });
}


function setDapurLed() {
  fetch(endpoint + "/dapur", {
        method: "POST"
  }).then(response => response.text()).then(() => location.reload())

  alert("Dapur LED state changed!");
}

function setKamarLed() {
  fetch(endpoint + "/kamar", {
        method: "POST"
  }).then(response => response.text()).then(() => location.reload())

  alert("Kamar LED state changed!");
}

function setTerasLed() {
  fetch(endpoint + "/teras", {
        method: "POST"
  }).then(response => response.text()).then(() => location.reload())

  alert("Teras LED state changed!");
}

getDapurLed();
getTerasLed();
getKamarLed();