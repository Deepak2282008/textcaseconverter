
const textInput=document.getElementById("textInput")
const upperBtn=document.getElementById("upperBtn")
const lowerBtn=document.getElementById("lowerBtn")
const capitalizeBtn=document.getElementById("capitalizeBtn")
const clearBtn=document.getElementById("clearBtn")

upperBtn.addEventListener("click", () => {
    textInput.value=textInput.value.toUpperCase()
})
lowerBtn.addEventListener("click", () => {
    textInput.value=textInput.value.toLowerCase()
})
capitalizeBtn.addEventListener("click", () => {
    let words=textInput.value.toLowerCase().split(" ")
    for (let i=0;i<words.length; i++) {
        if (words[i]) {  
            words[i]=words[i][0].toUpperCase()+words[i].substring(1)
        }
    }
    textInput.value=words.join(" ");
})

clearBtn.addEventListener("click", () => {
    textInput.value=""
})