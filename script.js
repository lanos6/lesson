let div = document.querySelector('.games')


const games = [
    {
        title : 'The Last Of Us',
        description : 'game about zombie',
        price : 499
    },
    {
        title : 'RDR',
        description : 'game about cowboys',
        price : 699
    },
    {
        title : 'detroit',
        description : 'game about robots',
        price : 399
    },
    {
        title : 'Spider Man Remastered',
        description : 'game about famous superhero',
        price : 799
    }

]



function renderGames () {
    div.innerHTML = ''
    for(let i = 0; i < games.length; i++ ){
        div.innerHTML += `
            <div class="game">
                <h2 class = "game__title">${games[i].title}</h2>
                <p class = game__dsc>${games[i].description}</p>
                <p class = "game__price">${games[i].price}</p>
                <button class = "game__btn">Детальніше</button>
            </div>
        `
    }
}



renderGames()


games.push(
    {
        title : 'Minecraft',
        description : 'game about blocks',
        price : 299
    }
)

renderGames()




