const STATIC_MEMES = [{
        url: "https://res.cloudinary.com/dtf1kbume/image/upload/v1718704016/samples/people/boy-snow-hoodie.jpg"
    },
    {
        url: "https://res.cloudinary.com/dtf1kbume/image/upload/v1718704016/samples/bike.jpg"
    },
    {
        url: "https://res.cloudinary.com/dtf1kbume/image/upload/v1718704018/samples/people/bicycle.jpg"
    },
    {
        url: "https://res.cloudinary.com/dtf1kbume/image/upload/v1718704017/samples/people/jazz.jpg"
    },
];

const memeList = document.getElementById("memeList");
const memeImage = document.getElementById("memeImage");

const topTextInput = document.getElementById("topText");
const bottomTextInput = document.getElementById("bottomText");

const displayTopText = document.getElementById("displayTopText");
const displayBottomText = document.getElementById("displayBottomText");

const randomBtn = document.getElementById("randomBtn");
const generateBtn = document.getElementById("generateBtn");

let selectedMeme = STATIC_MEMES[0].url;

function displayStaticMemes() {
    STATIC_MEMES.forEach((meme) => {
        const img = document.createElement("img");
        img.src = meme.url;

        img.addEventListener("click", () => {
            selectedMeme = meme.url;
            memeImage.src = selectedMeme;
        });

        memeList.appendChild(img);
    });
}
async function fetchRandomMeme() {
    try {
        const response = await fetch("https://api.imgflip.com/get_memes");
        const data = await response.json();

        const memes = data.data.memes;

        const randomIndex = Math.floor(Math.random() * memes.length);

        selectedMeme = memes[randomIndex].url;

        memeImage.src = selectedMeme;
    } catch (error) {
        console.log("Error fetching meme:", error);
    }
}

function generateMeme() {
    displayTopText.textContent = topTextInput.value;
    displayBottomText.textContent = bottomTextInput.value;

    memeImage.src = selectedMeme;
}
randomBtn.addEventListener("click", fetchRandomMeme);

generateBtn.addEventListener("click", generateMeme);
memeImage.src = selectedMeme;
displayStaticMemes();