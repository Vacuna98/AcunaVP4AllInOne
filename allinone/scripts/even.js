const apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";
const userNumber = document.getElementById("userNumber");
const enterBtn = document.getElementById("enterBtn");
const responseDisplay = document.getElementById("responseDisplay");

const getResponse = async (number) => {
    const response = await fetch(apiUrl + `/api/OddorEven/Check`);
    const data = response.text();
    return data;
};

enterBtn.addEventListener("click", async () => {
    if (userNumber.value === "")
        responseDisplay.textContent = "Error";
     else {
        let output = await getResponse(userNumber.value)
        responseDisplay.textContent = output;
    }
});

userNumber.addEventListener("keypress", async (event) => {
    if(event.key === "Enter"){
        if(userNumber.value === "")
            responseDisplay.textContent = "Error";
        else {
            let output = await getResponse(userNumber.value);
            responseDisplay.textContent = output;
        }
    }
});