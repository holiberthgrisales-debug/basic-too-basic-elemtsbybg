function generarcasillas() {
    let cantidad = document.getElementById("cantidad").value;
    let contenedor = document.getElementById("contenedorCasillas");
    contenedor.innerHTML = "";
    for (let i = 0; i < cantidad; i++) {
        contenedor.innerHTML += `
            <label> letra </label>
            <input type="text" id="letra${i}">
            <label>Frase</label>
            <input type="text" id="frase${i}"><br><br>
        `;
    }
}

function acrostico() {
    let cantidad = document.getElementById("cantidad").value;
    let resultado = "";
    for (let i = 0; i < cantidad; i++) {
        let letra = document.getElementById("letra" + i).value;
        let frase = document.getElementById("frase" + i).value;
        resultado += "<p><b>" + letra + "</b> - " + frase + "</p>";
    }
    document.getElementById("resultado").innerHTML = resultado;
}