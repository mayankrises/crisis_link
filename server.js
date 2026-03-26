const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    const filePath = path.join(__dirname, 'disaster-chat.html');
    if (fs.existsSync(filePath)) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(fs.readFileSync(filePath));
    } else {
      res.writeHead(404);
      res.end('disaster-chat.html not found in same folder');
    }
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

const wss = new WebSocket.Server({ server });

const rooms = {};

wss.on('connection', (ws) => {
  ws.id = Math.random().toString(36).substr(2, 8);
  ws.room = null;

  ws.on('message', (data) => {
    let msg;
    try { msg = JSON.parse(data); } catch { return; }

    if (msg.type === 'join') {
      ws.room = msg.room;
      ws.name = msg.name;
      ws.peerId = msg.from;

      if (!rooms[msg.room]) rooms[msg.room] = new Set();
      rooms[msg.room].add(ws);

      console.log(`[+] ${msg.name} joined room "${msg.room}" (${rooms[msg.room].size} peers)`);
      broadcastToRoom(msg.room, msg, ws);
    }
    else if (msg.type === 'leave') {
      leaveRoom(ws);
      broadcastToRoom(msg.room, msg, ws);
    }
    else if (msg.type === 'offer' || msg.type === 'answer' || msg.type === 'ice') {
      sendToPeer(msg.room, msg.to, msg);
    }
    else if (msg.type === 'chat') {
      broadcastToRoom(msg.room, msg, ws);
    }
  });

  ws.on('close', () => {
    if (ws.room && ws.peerId) {
      console.log(`[-] ${ws.name || ws.id} left room "${ws.room}"`);
      broadcastToRoom(ws.room, {
        type: 'leave', from: ws.peerId, name: ws.name, room: ws.room
      }, ws);
      leaveRoom(ws);
    }
  });

  ws.on('error', () => {});
});

function broadcastToRoom(room, msg, sender) {
  if (!rooms[room]) return;
  const payload = JSON.stringify(msg);
  rooms[room].forEach(client => {
    if (client !== sender && client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

function sendToPeer(room, peerId, msg) {
  if (!rooms[room]) return;
  const payload = JSON.stringify(msg);
  rooms[room].forEach(client => {
    if (client.peerId === peerId && client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

function leaveRoom(ws) {
  if (ws.room && rooms[ws.room]) {
    rooms[ws.room].delete(ws);
    if (rooms[ws.room].size === 0) delete rooms[ws.room];
  }
}

server.listen(PORT, () => {
  console.log('');
  console.log('  CrisisLink signaling server running');
  console.log('  ─────────────────────────────────────');
  console.log(`  Local:   http://localhost:${PORT}`);
  console.log(`  Network: http://<your-ip>:${PORT}`);
  console.log('');
  console.log('  Put disaster-chat.html in the same folder as this file.');
  console.log('  Open http://localhost:3000 in your browser.');
  console.log('');
});