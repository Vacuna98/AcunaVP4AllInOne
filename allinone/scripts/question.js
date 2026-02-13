const apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";
const userName = document.getElementById("userName");
const userTime = document.getElementById("userTime");
const enterBtn = document.getElementById("enterBtn");
const responseDisplay = document.getElementById("responseDisplay");

const getResponse = async (name, time) => {
    const response = await fetch (apiUrl + `/api/AskingQuestion/WakeUp/name/time`);
    const data = await response.text();
    return data;
};

enterBtn.addEventListener("click", async () => {
    if(userName.value == "" || userTime.value == ""){
        responseDisplay.textContent = "Error"
    } else {
        let response = await getResponse(userName.value, userTime.value);
        responseDisplay.textContent = response;
    };
})