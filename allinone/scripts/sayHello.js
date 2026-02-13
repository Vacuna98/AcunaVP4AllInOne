const apiUrl = "https://allinoneva-aub7cfhac7efacdn.westus3-01.azurewebsites.net";
const userInput = document.getElementById("userInput");
const enterBtn = document.getElementById("enterBtn");
const nameDisplay = document.getElementById("nameDisplay");

const getHello = async (name) => {
    const response = await fetch( apiUrl + `/api/HelloWorld/hello/${name}`);
    const data = await response.text();
    console.log(data);
    nameDisplay.textContent = data;
}

userInput.addEventListener("keydown", (event) => {
    console.log(event);
    if(event.key === "Enter"){
        nameDisplay.textContent = "Input a name"
    } else {
        getHello(userInput.value);
    }
})

enterBtn.addEventListener("click", () =>{
    if(userInput.value === ""){
        nameDisplay.textContent = "Input a name"
    } else {
        getHello(userInput.value);
    }
});