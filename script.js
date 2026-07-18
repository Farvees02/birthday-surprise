function showLove() {

    const message = `💌

    என் அன்பான Sappa ❤️
    
    உன்னை என் வாழ்க்கையில் பெற்றது
    எனக்குக் கிடைத்த மிக அழகான பரிசு.
    
    உன் சிரிப்பு என் மகிழ்ச்சி.
    உன் குரல் என் மனதின் அமைதி.
    உன் அன்பு என் வாழ்க்கையின் பலம்.
    
    உன்னுடன் இருக்கும் ஒவ்வொரு நொடியும்
    எனக்கு மிகவும் Special.
    
    நீ எப்போதும் சந்தோஷமாகவும்,
    ஆரோக்கியமாகவும்,
    உன் கனவுகள் அனைத்தையும் அடைந்தும்
    வாழ வேண்டும் என்று நான் வேண்டுகிறேன்.
    
    🎂 Happy Birthday My Sappa ❤️
    
    நான் எப்போதும் உன்னை நேசிப்பேன்.
    
    ❤️ I Love You Forever ❤️
    
    With Love,
    Farvees 💖`;
    
    let i = 0;
    
    document.getElementById("loveLetter").innerHTML = "";
    
    const timer = setInterval(function(){
    
        document.getElementById("loveLetter").innerHTML += message.charAt(i);
    
        i++;
    
        if(i >= message.length){
    
            clearInterval(timer);
            document.getElementById("cake").style.display = "block";
            confetti({
                particleCount: 250,
                spread: 180,
                origin: {
                    y: 0.6
                }
            });
        }
    
    },40);
    
    }
const photos = [
    "images/photo1.jpeg",
    "images/photo2.jpeg",
    "images/photo3.jpeg",
    "images/photo4.jpeg"
];

let current = 0;

setInterval(function () {
    current++;

    if(current >= photos.length){
        current = 0;
    }

    document.getElementById("photo").src = photos[current];

},3000);
function enterSite() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("passwordScreen").style.display = "flex";
}
function checkPassword() {
    const enteredPassword =
        document.getElementById("passwordInput").value;

    const correctPassword = "sappa";

    if (enteredPassword === correctPassword) {
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("main").style.display = "block";

        const music = document.getElementById("bgMusic");

        music.volume = 0.7;
        music.currentTime = 0;

        music.play().catch(function(error) {
            console.log("Music error:", error);
            alert("Music play ஆகவில்லை. Browser-ல் மீண்டும் Unlock Button அழுத்துங்கள்.");
        });

    } else {
        document.getElementById("passwordMessage").textContent =
            "❌ Wrong Password! மீண்டும் முயற்சி செய் ❤️";
    }
}