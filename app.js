const game = ()=> {
    let pScore = 0;
    let cScore = 0;
    
    //Start the game
    const startGame=()=>{
        const playBtn = document.querySelector('.intro button');
        const introScreen = document.querySelector('.intro');
        const match = document.querySelector('.match');

        playBtn.addEventListener("click",()=>{
            introScreen.classList.add("fadeOut");
            match.classList.add("fadeIn");
        });
    };
    //Play match
    const playmatch = () =>{
        const options = document.querySelectorAll('.options button');
        const playerHand = document/querySelector('.player-hand');
        const computerrHand = document/querySelector('.computer-hand');

        //computer options
        const computerOptions = ['rock','paper','scissors'];

        const computerNumber = math.floor(Math.random() * 3);
    }

    //Is call all the inner functions
    startGame();
};

//Start the game function
game();
