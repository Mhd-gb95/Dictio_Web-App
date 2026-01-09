document.addEventListener('DOMContentLoaded', function(){
let  searchInputElement = document.getElementById('searchInput');
const searchBtnElement = document.getElementById('searchBtn');
let wordElement = document.getElementById('word');
let phoneticElement = document.getElementById('phonetic');
const playBtnElement = document.getElementById('playBtn');
const partofspeechElement = document.querySelector('.part-of-speech');
const wordDefinition = document.querySelectorAll('li');
var audioLink = "";



     document.addEventListener("click", function (e) {
       e.preventDefault();

      if(e.target === searchBtnElement){
       updateDictionary();
       }

       else if (e.target === playBtnElement){
        let audio = new Audio(audioLink)
        audio.load();
        audio.play();
      }

         });


      document.addEventListener('keypress', function(e){
      if(e.key === "Enter"){
        updateDictionary();
      }
      });




function updateDictionary(){

       const mot = searchInputElement.value.trim();
       if (mot === "") {
         alert("Veuillez entrer un mot.");
         return;
       }

  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${mot}`)
        .then(response => {
          if (!response.ok) {
            throw new Error("Mot introuvable");
          }
          return response.json();
        })
        .then(data => {
            const definition1 = data[0].meanings[0].definitions[0].definition;
            const definition2 = data[0].meanings[0].definitions[1].definition;
            const partOfSpeech = data[0].meanings[0].partOfSpeech;
            const phonetic = data[0].phonetic;
            audioLink = data[0].phonetics[0].audio;

            wordDefinition[0].textContent = definition1;
            wordDefinition[1].textContent = definition2;
            wordElement.textContent = searchInputElement.value;
            phoneticElement.innerHTML = phonetic;

            searchInputElement.value = "";
            partofspeechElement.textContent = partOfSpeech;

            console.log(data)
         })
        .catch(error => {
          wordElement.textContent = "Erreur";
          wordDefinition[0].textContent = error.message;
          wordDefinition[1].remove()
          searchInputElement.value = "";
          console.log(error.message)
        });

        searchInputElement.blur();
}

});

