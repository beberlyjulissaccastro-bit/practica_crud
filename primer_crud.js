let nombre = document.getElementById("nombre")
let edad = document.getElementById("edad")
let curso = document.getElementById("curso")
let boton = document.getElementById("boton")
let cajaa = document.getElementById("cajaa")
let maestro = document.getElementById("maestro")
 let arreglo=[]
boton.addEventListener("click", mostrar)

function mostrar(){


         let n=nombre.value
         let e= edad.value
         let c= curso.value
         let m= maestro.value

       const objeto ={
       nombre1: n,
       edad1:e,
       curso1:c,
       maestro1:m
       }
        arreglo.push(objeto)

    cajaa.innerHTML=cajaa.innerHTML +
    `<div> 
    <p>${objeto.nombre1}</p>
    <p>${objeto.edad1}</p>
    <p>${objeto.curso1}</p>
    <p>${objeto.maestro1}</p>
    <hr>
    </div>`

   
}
