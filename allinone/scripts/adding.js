export const apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";
const number1 = document.getElementById("number1");
const number2 = document.getElementById("number2");
const enterBtn = document.getElementById("enterBtn");
const sumDisplay = document.getElementById("sumDisplay");

const getSum = async (num1, num2) => {
    const response = await fetch(apiUrl + `/api/AddingTwoNumbers/${num1}/${num2}`);
    const data = await response.text();
    return data;
};

enterBtn.addEventListener("click", async () => {
    if(number1.value == "" || number2.value == ""){
        sumDisplay.textContent = "enter two numbers"
    } else {
        let sum = await getSum(number1.value, number2.value);
        sumDisplay.textContent = sum;
    }
});
