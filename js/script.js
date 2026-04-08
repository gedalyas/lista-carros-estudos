let carros = [

    "Civic",
    "Corolla",
    "Golf",
    "Fiesta",
    "Focus",
    "Cruze",
    "Sentra",
    "Cruze",
    "Mazda3",
]
function pesquisarCarros() {
    let pesquisa = document.getElementById("input-pesquisa").value
    let intenLista = ""
    for (indice in carros) {
        let carro = carros[indice]
        if (carro.toLowerCase().includes(pesquisa.toLowerCase())) {
            intenLista += `
                <li class="list-group-item">
                    ${carro}
                </li>`
        }
}
document.getElementById("lista-carros").innerHTML = intenLista
}

function carregarCarros() {
    let intenLista = ""
    for (indice in carros) {
        let carro = carros[indice]
        intenLista += `
            <li class="list-group-item">
                ${carro}
            </li>`
        //alert(intenLista)
    }
    document.getElementById("lista-carros").innerHTML = intenLista
}