/*3. Seleccionar el primer elemento <h2> del documento y muestra su texto en la consola*/

console.log("=== EJERCICIO 03 ===");
console.log(document.querySelector("h2"));

/*4. Cambiar el contenido de todos los párrafos <p> para que diga: “Texto actualizado dinámicamente”*/

const Ejercicio04 = document.getElementById("Ejercicio04_10");

const parrafos = Ejercicio04.querySelectorAll("p");

parrafos.forEach(parrafo => {
    parrafo.textContent = "Texto actualizado dinámicamente";
});

/*5. Seleccionar la primera imagen del documento y cambia sus atributos src y alt*/

const img = document.querySelector("img");
img.setAttribute("src", "https://i.pinimg.com/originals/5b/84/bc/5b84bc302a7f061aa5684600b617b0b4.png");
img.setAttribute("alt", "Slime Rancher");

/*6. Agregar la clase "resaltado" a todos los elementos <li> y elimina la clase "oculto" si la tienen*/

const liAll = document.getElementById("miLista").querySelectorAll("li");

liAll.forEach(li => {
    li.classList.add("resaltado");
    li.classList.remove("oculto");
})

/*7. Seleccionar un <ul> por su id y muestra en consola el texto de cada hijo <li> usando un bucle for...of*/

const ul = document.getElementById("otraLista");

const listaLi = ul.children;

console.log("\n=== EJERCICIO 07 ===");
for (let li of listaLi) {
    console.log(li);
}

/*8. Para cada <div> del documento, cambiar su color de fondo a un color diferente (por ejemplo, usando un array de colores)*/

const colores = ["#2C3E50","#E74C3C","#ECF0F1","#F39C12","#16A085"];

const Ejercicio08 = document.getElementById("Ejercicio08");

const divAll = Ejercicio08.querySelectorAll("div");

divAll.forEach((div, i) => {
    div.style.backgroundColor = colores[i];
});

/*9. Crear un nuevo elemento <p> con texto “Elemento insertado con JS” y agrégalo al final del body*/

const Ejercicio09 = document.createElement("p");

const h2Ejercicio09 = document.createElement("h2");

Ejercicio09.textContent = "Elemento insertado con JS";

h2Ejercicio09.textContent = "Creación elemento <p> con JS";

document.querySelector("body").appendChild(h2Ejercicio09);
document.querySelector("body").appendChild(Ejercicio09);

/*10. Crear un nuevo <h3> y colócalo antes del primer <p> existente del documento*/

const Ejercicio10 = document.createElement("h3"); 

Ejercicio10.textContent = "Etiqueta <h3> creada desde JS antes del primer párrafo existente.";

const seccion10 = document.getElementById("Ejercicio04_10");

const primerParrafo = seccion10.querySelector("p"); 

seccion10.insertBefore(Ejercicio10, primerParrafo);

/*11. Crear un <ul> y agrega 5 <li> con los textos “Elemento 1”, “Elemento 2”, …, “Elemento 5”. Inserta la lista dentro de un <section> existente*/

const seccion11 = document.getElementById("Ejercicio11");

const ul11 = document.createElement("ul");

for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Elemento ${i}`;
    ul11.appendChild(li);
}

seccion11.appendChild(ul11);

/*12. Seleccionar un párrafo y reemplázalo por un nuevo elemento <div> con texto “Párrafo reemplazado”*/

const parrafoReemplazar = document.getElementById("parrafoReemplazar");

parrafoReemplazar.outerHTML = "<div> <b>Párrafo reemplazado</b></div>";

/*13. Seleccionar el último elemento <p> y elimínalo del DOM*/

const seccion13 = document.getElementById("Ejercicio13");

const ultimoParrafo = Array.from(seccion13.querySelectorAll("p")).pop();
ultimoParrafo.remove();

/*14. Vacíar por completo el contenido de un contenedor con id "contenido" sin borrar el contenedor*/

const contenido = document.getElementById("contenido");

contenido.innerHTML = "";

/*15. Clonar el primer <article> del documento y agrégalo al final del <main>*/

const main = document.querySelector("main");
const primerArticle = main.querySelector("article");

const clonArticle = primerArticle.cloneNode(true);

main.appendChild(clonArticle);

/*16. Seleccionar el primer <ul> y mueve su último <li> al principio de la lista*/

const listaReordenar = document.getElementById("listaReordenar");

const ultimoLi = listaReordenar.lastElementChild;

listaReordenar.prepend(ultimoLi);

/*17. Tomar todos los <p> dentro de un contenedor y reordénalos alfabéticamente según su texto.
(Tip: usa Array.from(), sort() y appendChild())*/

const seccion17 = document.getElementById("Ejercicio17");

const arr17 = Array.from(seccion17.querySelectorAll("p"));

arr17.sort((a, b) => a.textContent.localeCompare(b.textContent));

arr17.forEach(p => seccion17.appendChild(p));

/*18. A cada <section> del documento, agregar un atributo data-index con el número de posición de la sección*/

const seccion18 = document.getElementById("Ejercicio18");

const secciones18 = seccion18.querySelectorAll("section");

secciones18.forEach((section, index) => {
    section.setAttribute("data-index", index);
});

/*19. Contar cuántos nodos <div> hay en el documento y muestra el resultado en un nuevo <p> creado dinámicamente*/

const seccion19 = document.getElementById("Ejercicio19");

const numeroDiv = document.querySelectorAll("div").length;

const p19 = document.createElement("p");

p19.textContent = `Número de Divs: ${numeroDiv}`;

seccion19.appendChild(p19);

/*20. Crear dinámicamente un elemento <ul> que contenga dentro varios <li>, y dentro de cada <li> un <span> con texto “Nivel
interno”*/

const seccion20 = document.getElementById("Ejercicio20");

const ul20 = document.createElement("ul");

for (let i = 0; i <= 5; i++) {
    const li = document.createElement("li");

    li.innerHTML = "<span>Nivel interno</span>";

    ul20.appendChild(li);
}

seccion20.appendChild(ul20);

/*21. Crear 3 nuevos párrafos dentro de un div con id "contenedor". Luego elimina el segundo párrafo*/

const contenedor = document.getElementById("contenedor");

for (let i = 1; i <= 3; i++) {
    const p = document.createElement("p");

    p.textContent = `Párrafo Nro ${i}`;

    contenedor.appendChild(p);
}

contenedor.querySelector("p").nextElementSibling.remove();

/*22. Dentro de un <section>, crear un <h2> con texto “Título nuevo”, agregar debajo un <p> con texto “Descripción generada”,
agregar una lista <ul> con 3 ítems y finalmente, eliminar el <h2> original de esa sección (si existía)*/

const seccion22 = document.getElementById("Ejercicio22");

const h2Original = seccion22.querySelector("h2");

if (h2Original) {
    h2Original.remove();
}

const h2_22 = document.createElement("h2")
h2_22.textContent = "Título nuevo";
seccion22.appendChild(h2_22);

const p_22 = document.createElement("p");
p_22.textContent = "Descripción generada";
seccion22.appendChild(p_22);

const ul_22 = document.createElement("ul");

for (let i = 1; i <= 3; i++) {
    const li = document.createElement("li");

    li.textContent = `Item ${i}`;
    ul_22.appendChild(li);
}

seccion22.appendChild(ul_22);
