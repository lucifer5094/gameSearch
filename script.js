// // Gnews api
// const apiGnews = "79702133218318a314f5418f595a9508";

// // endpoint = "search" ,
// const urlg1 = "https://gnews.io/api/v4/{endpoint}?{parameters}&apikey=79702133218318a314f5418f595a9508"

/* ---------------------------------------------------------------------------

    |
    |               RAWG API
    |

   ---------------------------------------------------------------------------*/

const apirawg = "d59fe041993b4b8594db891404cf1b95"
const url1 = "https://api.rawg.io/api/platforms?key=d59fe041993b4b8594db891404cf1b95"
const url2 = "https://api.rawg.io/api/games?key=d59fe041993b4b8594db891404cf1b95"

const tempURL = "https://api.rawg.io/api/games?key=d59fe041993b4b8594db891404cf1b95&search=GTA5&page_size=1"

//   Game Input
let input1 = document.getElementById("game");
let searchbtn1 = document.getElementById("gameresult");
let container = document.getElementById("container");

//----result
// let backimage = document.getElementById("game-image");
// let gameTitle = document.getElementById("gameTitle");
// let rating = document.getElementById("rating");
// let releaseDate = document.getElementById("releaseDate");
// let gameGenre = document.getElementById("gameGenre");
// let gamePlatforms = document.getElementById("gamePlatforms");



if (searchbtn1) {
    searchbtn1.addEventListener("click", () => {
        gameData();
    })
}


async function gameData(game = input1.value.trim()) {

    if (game === "") {
        alert("enter game name.")
        input1.focus();
        return;
    }

    searchbtn1.disabled = true;

    try {
        const response = await fetch(`${url2}&search=${encodeURIComponent(game)}`);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            alert("Game not found.");
            return;
        }

        // container.classList.remo

        // {
        //     backimage.src = data.results[0].background_image;
        //     gameTitle.innerHTML = data.results[0].name;
        //     rating.innerHTML = "Rating : " + data.results[0].rating;
        //     releaseDate.innerHTML = "Release Date : " + data.results[0].released;
        //     gameGenre.innerHTML = "Game Genre : " + data.results[0].genres.map(genre => genre.name).join(", ")
        //     gamePlatforms.innerHTML = "platforms available : " + data.results[0].parent_platforms.map(pf => pf.platform.name).join(", ")
        // }

        container.innerHTML = "";

        let cards = "";

        data.results.forEach((game) => {

            cards += createCard(game);

        });

        container.innerHTML = cards;

        container.classList.remove("hidden");

        console.log(data);


    }
    catch (error) {
        alert(error.message)
    }

    finally {
        searchbtn1.disabled = false;
    }

}


function createCard(game) {

    return `

    <div class="game-card">

        <img
        src="${game.background_image}"
        alt="${game.name}"
        class="game-image">

        <div class="game-info">

            <h2 class="game-title">

                ${game.name}

            </h2>

            <div class="game-meta">

                <span>

                    ⭐ ${game.rating}

                </span>

                <span>

                    📅 ${game.released}

                </span>

            </div>

            <div class="game-genre">

                🎮
                ${game.genres
            .map(g => g.name)
            .join(" • ")}

            </div>

            <div class="game-platforms">

                💻
                ${game.parent_platforms
            .map(p => p.platform.name)
            .join(" • ")}

            </div>

        </div>

    </div>

    `;

}