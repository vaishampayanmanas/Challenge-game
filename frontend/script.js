'use strict';
const GameIdnputField = document.getElementById('gameId');
const NameInputField = document.getElementById('name');
const joinButton = document.getElementById('joinBtn');
const createButton = document.getElementById('createGame');


const socket = new WebSocket('ws://localhost:3000');

socket.onopen = () => {
    console.log('Connected to server');
}

joinButton.addEventListener('click', () => {
    console.log('Join button clicked');
    const gameId = GameIdnputField.value;
    const name = NameInputField.value;
    if (gameId && name) {
        const joinMessage = {
            action: 'join',
            gameId: gameId,
            playerName: name
        };
        socket.send(JSON.stringify(joinMessage));
        console.log(`Sent join request for game ID: ${gameId}`);
    } else {
        alert('Please enter Game ID and name');
    }
});

createButton.addEventListener('click', () => {
    const createMessage = {
        action: 'create',
        playerName: NameInputField.value,
        numPlayers: 4
    };
    socket.send(JSON.stringify(createMessage));
    console.log('Sent create game request');
});

socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.type === 'joinRes') {
        if (data.status === 'success') {
            alert(`Successfully joined game with ID: ${data.gameId}`);
        }
        else {
            alert(`Failed to join game: ${data.message}`);
        }
    }

}