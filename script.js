const bgMusic = document.getElementById("bgMusic");
const giftBox = document.getElementById("giftBox");

const giftPage = document.getElementById("giftPage");
const passwordPage = document.getElementById("passwordPage");
const welcomePage = document.getElementById("welcomePage");
const storyPage = document.getElementById("storyPage");
const galleryPage = document.getElementById("galleryPage");
const letterPage = document.getElementById("letterPage");
const finalPage = document.getElementById("finalPage");


const enterBtn = document.getElementById("enterBtn");
const password = document.getElementById("password");
const error = document.getElementById("error");

const giftChoicePage = document.getElementById("giftChoicePage");

const storyBtn = document.getElementById("storyBtn");
const galleryBtn = document.getElementById("galleryBtn");
const letterBtn = document.getElementById("letterBtn");
const surpriseBtn = document.getElementById("surpriseBtn");





// Gift Box Click

giftBox.addEventListener("click",()=>{

    giftPage.style.display="none";

    bgMusic.play();

    passwordPage.style.display="flex";

});

// Love Letter Typing Effect

const loveText = 
`Dear Saniya ❤️

Thank you for being a beautiful part of my life.

Through every up and down,
your presence always gave me happiness.

This website is a small gift,
but my feelings for you are much bigger.

With lots of love,
Sahid Anowar ❤️`;


let index = 0;


function typeLetter(){

    if(index < loveText.length){

        document.getElementById("loveText").innerHTML += loveText.charAt(index);

        index++;

        setTimeout(typeLetter,50);

    }

}







// Password Check

enterBtn.addEventListener("click",()=>{


    if(password.value==="0405"){


        passwordPage.style.display="none";

        welcomePage.style.display="flex";


    }

    else{


        error.innerHTML="Wrong Password 😢 Try Again";


    }


});







// Welcome to Story

storyBtn.addEventListener("click",()=>{


    welcomePage.style.display="none";

    storyPage.style.display="flex";


});







// Story to Gallery

galleryBtn.addEventListener("click",()=>{


    storyPage.style.display="none";

    galleryPage.style.display="flex";


});







// Gallery to Letter

letterBtn.addEventListener("click",()=>{


    galleryPage.style.display="none";

    letterPage.style.display="flex";

    typeLetter();


});







// Letter to Final Surprise

surpriseBtn.addEventListener("click",()=>{


    letterPage.style.display="none";

    giftChoicePage.style.display="flex";


});







// Fireworks Effect

function createFirework(x, y){

    const colors = [
        "#ff4d94",
        "#ffffff",
        "#ffd700",
        "#ff69b4",
        "#00ffff"
    ];


    for(let i = 0; i < 35; i++){

        const spark = document.createElement("div");

        spark.className = "firework";


        spark.style.left = x + "px";
        spark.style.top = y + "px";


        spark.style.background =
        colors[Math.floor(Math.random()*colors.length)];


        spark.style.setProperty(
            "--x",
            `${Math.random()*600-300}px`
        );


        spark.style.setProperty(
            "--y",
            `${Math.random()*600-300}px`
        );


        document.body.appendChild(spark);


        setTimeout(()=>{
            spark.remove();
        },2000);


    }

}





function startFireworks(){


    createFirework(
        window.innerWidth*0.3,
        window.innerHeight*0.4
    );


    setTimeout(()=>{

        createFirework(
            window.innerWidth*0.7,
            window.innerHeight*0.35
        );

    },1500);



    setTimeout(()=>{

        createFirework(
            window.innerWidth*0.5,
            window.innerHeight*0.25
        );

    },3000);


}

// Bouquet Selection

const bouquets = document.querySelectorAll(".bouquet");


bouquets.forEach((bouquet)=>{


    bouquet.addEventListener("click",()=>{


        bouquets.forEach((b)=>{

            b.classList.remove("selected");

        });


        bouquet.classList.add("selected");


        setTimeout(()=>{


            giftChoicePage.style.display="none";


            finalPage.style.display="flex";


            startFireworks();


        },1000);


    });


});