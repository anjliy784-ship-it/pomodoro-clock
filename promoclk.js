const timerDisplay = document.querySelector(".timerDisplay");
const start = document.querySelector(".start");
const pause = document.querySelector(".pause");
const resume = document.querySelector(".resume");
const reset = document.querySelector(".reset");

let minutes = 25;
let seconds = 0;
let timerId = null;

// display timer on screen 

function updateTimer() {
    timerDisplay.textContent = `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
}

// start countdown
function startTimer(){
    timerId =setInterval(()=> {
        if(minutes === 0 && seconds ===0){
            clearInterval(timerId);
            alert("Time's up!😨");
            return;
        }

        if(seconds ===0){
            minutes--;
            seconds=59;
        }else{
            seconds--;
        }
        updateTimer();
    },1000)
};

// start button

start.addEventListener("click" ,() =>{
      if(timerId === null){
       startTimer();
      }

});

// pause  button 

pause.addEventListener("click",()=>{
    clearInterval(timerId);
    timerId = null;
    }
);

// resume button 

resume.addEventListener("click" ,()=>{

    if(timerId === null && !(minutes ===0 && seconds === 0)){
   startTimer();
    }

});

// reset button 

reset.addEventListener("click" ,() => {
    clearInterval(timerId);
    timerId = null;

    minutes =25;
    seconds=0;
    updateTimer()
});
updateTimer();