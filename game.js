class Game {
    constructor(id, numPlayers) {
        this.id = id;
        this.numPlayers = numPlayers;
        this.players = [];
        this.started = false;
        this.deckId = null;
    }

    addPlayer(name) {
        this.players.push(new Player(name));
        console.log(this.players.map(p => p.name));
    }
}

class Player {
    constructor(name) {
        this.id = Math.floor(Math.random() * 10000);
        this.name = name;
        this.cards = [];
    }
}

module.exports = Game;