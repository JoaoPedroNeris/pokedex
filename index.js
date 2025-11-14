let tipoCor = {
    grass: "bg-green-500",
    poison: "bg-purple-500",
    fire: "bg-red-500",
    flying:"bg-slate-300",
    water: "bg-blue-500",
    bug: "bg-green-700",
    normal: "bg-slate-500"

}

async function buscarPokemons(url) {
    const request = await fetch(url)
    const response = await request.json()
    carregarPokemons(response.results)
}
buscarPokemons('https://pokeapi.co/api/v2/pokemon')

function carregarPokemons(pokemons) {
    let grade = document.querySelector('#grade');
    grade.innerHTML = '';

    pokemons.map(async (pokemon) => {
        const request = await fetch(pokemon.url)
        const response = await request.json()

        let tipos = `
        <div class="flex gap-1 mt-2 justify-center">
        ${
            response.types.map(tipo => {
                return `
                <div class="leading-4 px-2 rounded uppercase text-xs font-semibold text-white ${tipoCor[tipo.type.name]}">${tipo.type.name}</div>
                `
            })
        }
        </div>`

        grade.innerHTML += `
        <div class="border border-black/20 bg-white rounded-md p-4">
            <img class="m-auto" src="${response.sprites.front_default}" alt="">
            <h2 class="text-center text-xl font-bold">${pokemon.name}</h2>
            ${tipos}
        </div>`;
    })
}