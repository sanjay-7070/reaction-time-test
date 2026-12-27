let box = document.getElementById("box");
let clickLabel = document.getElementById("clickLabel");
let time = document.getElementById("time");
let bestt  = document.getElementById("best");
let average = document.getElementById("avg");
let attemptsNo = document.getElementById("attemptsNo");
let gameReady = false;
let startTime,endTime,reactionTime;
let attempts = 0;
let times = [];
let waiting = false;



function start(){
    
    
        if(gameReady){
            waiting = false;
            endTime = Date.now();
            attempts++;
            attemptsNo.textContent=`Attempts: ${attempts}/5`;
            reactionTime = endTime - startTime;
            times.push(reactionTime);
            clickLabel.textContent="Wait...";
            time.textContent=`Reaction Time: ${reactionTime}ms`;
            
            gameReady = false;

            if(attempts==5){
                let sum = 0,avg,best = times[0];
                clickLabel.textContent="Game Over! Click to try again";
                time.textContent=`Reaction Time: ${reactionTime}ms`;
                box.style.backgroundColor="rgb(141, 11, 255)";
                for(let i = 0;i<=times.length-1;i++){
                    sum+=times[i];
                    if (times[i]<best){
                        best = times[i];
                    }

                }
                avg = sum/times.length;
                bestt.textContent=`Best: ${best}ms`;
                average.textContent=`Average: ${Math.round(avg)}ms`;
                console.log("Game finished!");
                attempts = 0;
                endTime=0;
                startTime=0;
                times = [];
            }
            else{
                start();
            }
        }
        

        else if(waiting==false && !gameReady){
            bestt.textContent="";
            average.textContent="";
            waiting = true;
            let delay = (Math.random()*6000)+2000;
            box.style.backgroundColor = "red";
            clickLabel.textContent = "Wait...";
            setTimeout(() =>{
                box.style.backgroundColor = "greenyellow";
                clickLabel.textContent="Click!!";
                gameReady=true;
                startTime = Date.now();
            },delay);
        }

    }
