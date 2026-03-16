
let clicks = 0
let time = 5
let started = false

const clickArea = document.getElementById("clickArea")
const clicksEl = document.getElementById("clicks")
const timeEl = document.getElementById("time")
const cpsEl = document.getElementById("cps")

clickArea.addEventListener("click",()=>{

if(!started){
started = true
startTimer()
}

if(time>0){
clicks++
clicksEl.innerText = clicks
}

})

function startTimer(){

let timer = setInterval(()=>{

time--
timeEl.innerText = time

if(time<=0){

clearInterval(timer)

let cps = (clicks/5).toFixed(2)
cpsEl.innerText = cps

clickArea.innerText="DONE"

}

},1000)

}

function restart(){
location.reload()
}