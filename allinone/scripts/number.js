const apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";
const inputNumber = document.getElementById("inputNumber");
const enterBtn = document.getElementById("enterBtn");
const responseDisplay = document.getElementById("responseDisplay");

const getResponse = async (number) => {
 const response = await fetch(apiUrl + `/api/ReverseItNum/${number}`);
 const data = await response.text();
 return data;
};

inputNumber.addEventListener("keypress", async (event) => {
    if(event.key === "Enter"){
        if(inputNumber.value !== ""){
            let reversed = await getResponse(inputNumber.value)
            responseDisplay.textContent = reversed;
        }
        else{
            responseDisplay.value = "Error";
        }
    }
});

enterBtn.addEventListener("click", async () => {
    if(inputNumber.value !== ""){
            let reversed = await getResponse(inputNumber.value)
            responseDisplay.textContent = reversed;
        }
        else{
            responseDisplay.value = "Error";
        }
});