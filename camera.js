const URL = "https://teachablemachine.withgoogle.com/models/p_bLGr5Kb/";
const videoElement = document.querySelector("#webcam");
const scanBtn = document.querySelector("#scan-btn");
let model;
async function startApp() {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    const facing = stream.getVideoTracks()[0].getSettings().facingMode;
    if (facing !== "environment") {
        videoElement.style.transform = "scaleX(-1)";
    }
    videoElement.srcObject = stream;
    model = await tmImage.load(URL + "model.json", URL + "metadata.json");
    console.log("Нейросеть успешно загружена!");
}
scanBtn.addEventListener("click", async function() {
    const predictions = await model.predict(videoElement);
    let bestClass = "";
    let maxProbability = 0;
    for (let i = 0; i < predictions.length; i++) {
        if (predictions[i].probability > maxProbability) {
            maxProbability = predictions[i].probability;
            bestClass = predictions[i].className;
        }
    }
    console.log("Вижу:", bestClass, "Уверенность:", Math.round(maxProbability * 100) + "%");
    if (maxProbability > 0.80 && bestClass !== "empty") {
        window.location.href = "catalog.html?item=" + bestClass;
    } else {
        alert("Механизм не распознан. Поднесите прибор ближе или улучшите свет.");
    }
});
startApp();
