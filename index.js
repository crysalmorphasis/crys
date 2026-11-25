const titles = document.getElementsByClassName("title")
const headings = document.getElementsByClassName("heading")
amtgen = titles.length + headings.length
var amtneed = 0
const colors = ["#e78284", "#a6d189", "#e5c890", "#8caaee", "#f5bde6", "#8bd5ca"]

function colorrandom() {
    while (amtneed < titles.length) {
    var colorpick = colors[Math.floor(Math.random) * colors.length]
    titles[amtneed].style.color = colorpick
    amtneed += 1
}

amtneed = 0

while (amtneed < headings.length) {
    var colorpick = colors[Math.floor(Math.random) * colors.length]
    headings[amtneed].style.color = colorpick
    amtneed += 1
}
}

colorrandom()