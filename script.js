
// Input aur button
const input = document.querySelector('.search-area input');
const searchBtn = document.querySelector('.search-area button');

// Result section
const resultDiv = document.querySelector('.result');

// Word title
const wordTitle = document.querySelector('.result h2');

// Meaning
const partOfSpeech = document.querySelector('.meaning h4');
const definition = document.querySelector('.meaning p');

// Example
const exampleText = document.querySelector('.example p');
let err = document.querySelector(".error");
let main = document.querySelector("main");

async function getMeaning(word) {
    try {
        err.style.display = "none";
        main.style.display = "block";
        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        const meaning = await axios.get(url);
        const data = meaning.data[0];
        console.log(data);
        wordTitle.innerText = data.word;
        partOfSpeech.innerText = data.meanings[0].partOfSpeech;
        definition.innerText = data.meanings[0].definitions[0].definition;
        exampleText.innerText = data.meanings[0].definitions[0].example || "No example available";
    } catch (error) {
        let err = document.querySelector(".error");
        let main = document.querySelector("main");

        err.style.display = "block";
        main.style.display = "none";
        console.log("error: " + error)
    }
}


searchBtn.addEventListener("click", () => {
    getMeaning(input.value.trim());
})

input.addEventListener("keypress", function(e) {
    if(e.key === "Enter") {
        getMeaning(input.value.trim());
    }
    console.log(e.key);
});

