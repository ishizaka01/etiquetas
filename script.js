const btnGerar = document.getElementById("gerar");
const areaEtiquetas = document.getElementById("etiquetas");

btnGerar.addEventListener("click", () => {

    const texto = document.getElementById("textoEtiqueta").value;
    const quantidade = Number(document.getElementById("quantidade").value);

    areaEtiquetas.innerHTML = "";

    if(texto.trim() === ""){
        alert("Digite um texto para a etiqueta!");
        return;
    }

    for(let i = 1; i <= quantidade; i++){

        const etiqueta = document.createElement("div");

        etiqueta.classList.add("etiqueta");

        etiqueta.textContent = texto;

        areaEtiquetas.appendChild(etiqueta);
    }

});