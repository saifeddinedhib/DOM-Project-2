function getRandomColor(){
    const lettres = "0123456789ABCDEF"

    let color = "#"
    for (let index = 0; index < 6 ; index++) {
         const randomIndex = Math.floor(Math.random()*16)
         color +=  lettres [randomIndex]
    }
    console.log("randomColor", color);
    return color
}

let btnChangeColor = document.getElementById('color-btn')
let div = document.getElementById('color-box')

btnChangeColor.addEventListener('click', function(){
    let codeColor = getRandomColor()
    // div.setAttribute('style', background-color: ${codeColor} )
    div.style.backgroundColor = codeColor
})