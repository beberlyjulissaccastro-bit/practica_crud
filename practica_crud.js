let persona = document.getElementById("persona")
let mascota = document.getElementById("mascota")
let edad = document.getElementById("edad")
let raza = document.getElementById("boton")
let boton = document.getElementById("raza")
let caja1= document.getElementById("caja1")

 let arreglo=[]
boton.addEventListener("click", mostrar)

function mostrar(){

let p= persona.value 
let m= mascota.value 
let e= edad.value 
let r= raza.value


       const objeto ={
       persona1: p,
       edad1: e,
       mascota1:m,
       raza1:r
       }
        arreglo.push(objeto)


         caja1.innerHTML=caja1.innerHTML +
    `<div> 
    <p>${objeto.persona1}</p>
    <p>${objeto.edad1}</p>
    <p>${objeto.mascota1}</p>
    <p>${objeto.raza1}</p>
    <hr>
    </div>`





}