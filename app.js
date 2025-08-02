const monthName = document.querySelector(".month-name");
const date = document.querySelector(".date");

const currentDate = new Date();


monthName.textContent = currentDate.toLocaleString("en", {month: "long"});
date.textContent = currentDate.toLocaleTimeString();