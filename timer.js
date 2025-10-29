const counter = document.querySelector(".counter");
const days = document.querySelector(".days");
const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");

const targetDate = "27 April 2025";

function counting(){
    const reachingDate = new Date(targetDate)
    const presentDate = new Date();
    const count = (reachingDate - presentDate)/1000;

    const day = Math.floor(count / 3600 / 24);
    const hour = Math.floor(count / 3600) % 24;
    const minute = Math.floor(count / 60) % 60;
    const second = Math.floor(count % 60);

    days.textContent = day.toString().padStart(2, 0);
    hours.textContent = hour.toString().padStart(2, 0);
    minutes.textContent = minute.toString().padStart(2, 0);
    seconds.textContent = second.toString().padStart(2, 0);

    if(day <= 0 && hour <= 0 && minute <= 0 && second <= 0){
        counter.innerHTML = "<h2>Your Journey Officially Begins🎉</h2>";
    }
    

}
setInterval(counting, 1000);