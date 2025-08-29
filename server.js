const websocket = require('ws');

class ClientConnection {
    constructor(ws) {
        this.ws = ws;
        this.subscriptions = {};
        this.disconnectionFunction = function() {
            console.log('client disconnected');
        };
        this.ws.on('close', () => {
            this.disconnectionFunction(ws);
        });
        this.ws.on('message', (message) => {
            const MessageObj = JSON.parse(message.toString()); 
            if (this.subscriptions[MessageObj.action]) {
                this.subscriptions[MessageObj.action].forEach(func => func(MessageObj));
            } 
        });
    }

    subscribe(message, callback) {
        if (this.subscriptions[message]) {
            this.subscriptions[message].push(callback);
        }
        else {
            this.subscriptions[message] = [callback];
        }
        const subId = this.subscriptions[message].length - 1;
        return (function() {
            this.subscriptions[message].splice(subId, 1);
        }).bind(this);
    }

    handleJoin(callback) {
        this.subscribe('join', callback);
    }

    handleCreate(callback) {
        this.subscribe('create', callback);
    }

    handleDisconnection(callback) {
        this.disconnectionFunction = callback;
    }

    send(data) {
        this.ws.send(data);
    }
}


class SocketServer extends websocket.Server {
    constructor(webserver) {
        super({ server: webserver });
    }

    listen(callback) {
        this.on('connection', this.handleConnection(callback));
    }

    handleConnection(callback) {
        return (function (ws) {
            const cc = new ClientConnection(ws);
            callback(cc);
        }).bind(this);
    }        
}

module.exports = SocketServer;