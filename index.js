import { catsData } from '/data.js'

const emotionRadios = document.getElementById('emotion-radios')
const getImageBtn = document.querySelector('#get-image-btn');
const gifsOnlyOption = document.querySelector('#gifs-only-option');

emotionRadios.addEventListener('change',highlightCheckedOption)
getImageBtn.addEventListener('click', getMatchingCatsArray);

function getMatchingCatsArray(){
    const isGif = gifsOnlyOption.checked;
    if(document.querySelector('input[type="radio"]:checked')){
        const selectedEmotion = document.querySelector('input[type="radio"]:checked').value;
        console.log(selectedEmotion.value);
        console.log(isGif)

                /*
        Challenge:
        1. Use the .filter() and .includes() methods to get 
        an array of cats which have the selected emotion
        in their emotionTags array. 
        2. Store this array in a const and log it out to check
        it's working. Think: what would be a good name for the
        const?
        */ 
       const matchingCatsArray = catsData.filter((cat) => { 
        
            if(gifsOnlyOption.checked){
                return cat.emotionTags.includes(selectedEmotion) && cat.isGif
            }else{
                return cat.emotionTags.includes(selectedEmotion);
            }
    
        });
       return matchingCatsArray;
    }
    
}

function highlightCheckedOption(e){

    const radioArray = document.getElementsByClassName('radio');
    for(let radio of radioArray){
        radio.classList.remove('highlight');
    }
    document.getElementById(e.target.id).parentElement.classList.add('highlight')
}

function getEmotionsArray(cats){
    const emotionsArray = []
    for (let cat of cats){
        for (let emotion of cat.emotionTags){
            if(!emotionsArray.includes(emotion)){
                emotionsArray.push(emotion)
            }
        }
    }
    return emotionsArray
}

function renderEmotionsRadios(cats){
    
    let radioItems = ``
    const emotions = getEmotionsArray(cats)
    for (let emotion of emotions){
/*
Challenge:
1. Swap out `<p>${emotion}</p>` for HTML
   that will render a radio input for each
   emotion. Remember to use "type", "id", 
   "value", and "name" properties on each radio.
   ("id" and "value" can both be set to the
   "emotion").
2. Remember to give each radio a label.
   (What property does a label need?)
3. Enclose each individual radio input in this div:
   <div class="radio">
      **RADIO HERE**
   </div>
*/ 
        // radioItems += `<p>${emotion}</p>` 
        radioItems += `
            <div class="radio">
                <label for="${emotion}">${emotion}</label>
                <input   
                    type="radio"
                    id="${emotion}"
                    value="${emotion}"
                    name='emotions'
                />
                
                
            </div>`
    }
    emotionRadios.innerHTML = radioItems
}

renderEmotionsRadios(catsData)




