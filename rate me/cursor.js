let innercursor = document.querySelector('.inner-cursor')
let outercursor = document.querySelector('.outer-cursor')

document.addEventListener("mousemove", movecursor)

function movecursor(e){
    let x = e.clientX;
    let y = e.clientY;
    innercursor.style.left =`${x}px`
    innercursor.style.top =`${y}px`
    outercursor.style.left =`${x}px`
    outercursor.style.top =`${y}px`
}