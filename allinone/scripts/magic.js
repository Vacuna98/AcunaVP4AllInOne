apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";

const enterQuestion = document.getElementById("enterQuestion");
const enterBtn = document.getElementById("enterBtn");
const responseDisplay = document.getElementById("responseDisplay");

const getResponse = async (question) => {
    const response = await fetch(apiUrl + `/api/Magic8Ball/${question}`)
    const data = await response.text();
    return data;
};

enterBtn.addEventListener("click", async () => {
    //insert input validation here ; also for ?
    if(!enterQuestion.value.includes("?"))
        responseDisplay.textContent = "Enter a valid question with question mark!"
    else{
        let magicResponse = await getResponse(enterQuestion.value);
        responseDisplay.textContent = magicResponse;
    }
});