apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";
const inputNum1 = document.getElementById("inputNum1");
const inputNum2 = document.getElementById("inputNum2");
const enterBtn = document.getElementById('enterBtn');
const responseDisplay = document.getElementById("responseDisplay");

const getResponse =  async (num1, num2) => {
    const response = await fetch(apiurl + `/api//${num1}/${num2}`)
    const data = await response.text()
    return data;
}

enterBtn.addEventListener("click", async () => {
    if(inputNum1.value == "" || inputNum2.value == "")
    {
        responseDisplay.textContent = "Please input a number for both values!"
    }
    else{
        let greaterLess = await getResponse(inputNum1.value, inputNum2.value)
        responseDisplay.textContent = greaterLess;
    }
})