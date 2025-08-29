const express = require('express');
const WebSocketServer = require('./server');
const Game = require('./game');
const http = require('http');
const app = express();

app.use(express.static('frontend'));
const games = {}

const port = 3000;

const server = http.createServer(app);
const wss = new WebSocketServer(server);

wss.listen((ws) => {
    console.log('New client connected');
    
    ws.handleJoin((message) => {
        console.log(`Client requested to join game with ID: ${message.gameId}`);
        if (games[message.gameId]) {
            const playerId = games[message.gameId].addPlayer(message.playerName);
            ws.send(JSON.stringify({type: 'joinRes', status: 'success', gameId: message.gameId, playerId}));
        } else {
            ws.send(JSON.stringify({type: 'joinRes', status: 'error', message: 'Game not found'}));
        }
    });

    ws.handleCreate((message) => {
        let gameId = Math.floor(Math.random() * 10000);
        while (games[gameId]) {
            gameId = Math.floor(Math.random() * 10000);
        }
        games[gameId] = new Game(gameId, message.numPlayers);
        const playerId = games[gameId].addPlayer(message.playerName);
        ws.send(JSON.stringify({type: 'createRes', status: 'success', gameId, playerId}));
        console.log(`Created new game with ID: ${gameId}`);
    });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Server is listening on http://0.0.0.0:${port}`);
});
    