const apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";
const userInput = document.getElementById("userInput");
const responseDisplay = document.getElementById("responseDisplay");
const enterBtn = document.getElementById("enterBtn");

const getResponse = async (string) => {
    const reponse = await fetch (apiUrl + `/api/ReverseItAlpha/${word}`);
    const data = await responseDisplay.textContent();
    return data;
}

userInput.addEventListener("keypress", async (event) => {
    if(event.key === "Enter"){
        let reversed = await getResponse(userInput.value)
        displayResponse.textContent = reversed;
    } else{
        responseDisplay.value = "Error"
    }
});

enterBtn.addEventListener("click", async () => {
    if(userInput.value != ""){
        let reversed = await getResponse(userInput.value)
        responseDisplay.textContent = reversed;
    } else {
        responseDisplay.value = "Error"
    }
});