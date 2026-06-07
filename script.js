// ===== STARS =====

const starsContainer =
document.getElementById("stars");

for(let i=0;i<120;i++){

    const star =
    document.createElement("div");

    star.classList.add("star");

    star.style.left =
    Math.random()*100+"%";

    star.style.top =
    Math.random()*100+"%";

    star.style.animationDelay =
    Math.random()*2+"s";

    starsContainer.appendChild(star);
}

function showPopup(message){

    document.getElementById(
    "popupMessage"
    ).innerHTML = message;

    document.getElementById(
    "popupOverlay"
    ).style.display = "flex";
}

function closePopup(){

    document.getElementById(
    "popupOverlay"
    ).style.display = "none";
}

// ===== BALLOONS =====

for(let i=0;i<15;i++){

    const balloon =
    document.createElement("div");

    balloon.classList.add("balloon");

    balloon.innerHTML =
    ["🎈","🎉","✨","🎂"]
    [Math.floor(Math.random()*4)];

    balloon.style.left =
    Math.random()*100+"vw";

    balloon.style.animationDuration =
    (8+Math.random()*8)+"s";

    document.body.appendChild(balloon);
}


// ===== CONFETTI =====

function createConfetti(){

    for(let i=0;i<80;i++){

        const confetti =
        document.createElement("div");

        confetti.innerHTML =
        ["🎉","🎊","✨","🎂","🎈"]
        [Math.floor(Math.random()*5)];

        confetti.style.position =
        "fixed";

        confetti.style.left =
        Math.random()*100+"vw";

        confetti.style.top =
        "-50px";

        confetti.style.fontSize =
        (20+Math.random()*20)+"px";

        document.body.appendChild(
        confetti);

        setTimeout(()=>{

            confetti.style.transition =
            "4s linear";

            confetti.style.top =
            "110vh";

        },50);

        setTimeout(()=>{
            confetti.remove();
        },4500);
    }
}

// ===== HUB =====
function openGameHub(){

    const hub =
    document.getElementById("gameHub");

    hub.classList.remove("hidden");

    hub.style.display = "block";

    createConfetti();

    hub.scrollIntoView({
        behavior:"smooth"
    });
}

// ===== MINESWEEPER =====

const bombMessages = [

"💣 BOOM! Choti accidentally exchanged all birthday gifts for snacks.",

"💣 BOOM! Chal re pakodi, Naachke dikha.",

"💣 BOOM! Cake security has failed. All frosting is missing.",

"💣 BOOM! Pakode khatam ho gye.",

"💣 BOOM! Age +1. Dimaagi santulan -1.",

"💣 BOOM! Your next side quest is finding where the cake went.",

"💣 BOOM! Choti packet, Bada Dhamaka.",

"💣 BOOM! Achievement Unlocked: Professional Bomb Finder.",

"🚀 BOOM! #Desh Ka bhavishya khatre mein hai.",

];

function showMinesweeper(){

    const gameArea =
    document.getElementById(
    "gameArea"
    );

    gameArea.innerHTML = `
    <h2>💣 Minefield of Destiny</h2>
    <p>Avoid the birthday bombs!</p>
    <div id="mineGrid"
    class="mine-grid"></div>
    `;

    const grid =
    document.getElementById(
    "mineGrid"
    );

    const bombs=[];

    while(bombs.length<5){

        let random =
        Math.floor(
        Math.random()*16
        );

        if(!bombs.includes(random))
        bombs.push(random);
    }

    for(let i=0;i<25;i++){

        const cell =
        document.createElement(
        "div"
        );

        cell.className =
        "mine-cell";

        cell.onclick=()=>{

            if(bombs.includes(i)){

                cell.innerHTML="💥";

               showPopup(
                  bombMessages[
                  Math.floor(
                  Math.random()*
                  bombMessages.length
                 )
                 ]
                 );

            }else{

                cell.innerHTML="🎂";
            }

            cell.style.pointerEvents=
            "none";
        };

        grid.appendChild(cell);
    }
}

// ===== FORTUNE =====

const fortunes = [

"🌟 Faltu ke chize na sochkar Apne doston ko kilaegi, toh jaroor PM ban jaegi.",

"🎉 Jald hi Ek *Comfortable* size ka ladka milega, jo loyal bhi hoga.",

"🏆 Bacchon ke bhavishya ka dhyaan rakhegi toh, tera bhavisha aaram se sundar hoga."
];

function showFortuneGame(){

    document.getElementById(
    "gameArea"
    ).innerHTML=`

    <h2>
    🔮 Birthday Fortune Machine
    </h2>

    <p>
    Reveal your destiny, Choti.
    </p>

    <button onclick="getFortune()">
    Reveal Fortune
    </button>

    <div id="fortuneResult"></div>
    `;
}

function getFortune(){

    const fortune =
    fortunes[
    Math.floor(
    Math.random()*fortunes.length
    )
    ];

    document.getElementById(
    "fortuneResult"
    ).innerHTML =
    `<h3>${fortune}</h3>`;
}