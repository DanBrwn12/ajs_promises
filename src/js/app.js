import GameSavingLoader from "./GameSavingLoader";

GameSavingLoader.load()
    .then(saving => {
        console.log('Успешно', saving)
    })
    .catch(error => {
        console.log('Ошибка', error)
    })