const text = [
"Impulsa tu negocio con tecnología",
"Creamos páginas que atraen clientes",
"Transforma tu negocio digitalmente"
]

let index = 0
let char = 0

function type(){

let current = text[index]

document.getElementById("typing").textContent =
current.substring(0,char)

char++

if(char > current.length){
char = 0
index++

if(index >= text.length){
index = 0
}
}

setTimeout(type,80)
}

type()