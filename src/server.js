'use strict';

require('dotenv').config();

// Zava Operator Console: shows plant operators their line controllers and
// pushes live values over a WebSocket. PSM demonstration code.
const http = require('http');
const express = require('express');
const WebSocket = require('ws');
const argv = require('minimist')(process.argv.slice(2));

const app = express();
const server = http.createServer(app);
const sockets = new WebSocket.Server({ server, path: '/live' });

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/version', (req, res) => res.json({ version: '1.1.0' }));

app.get('/lines', (req, res) => {
  res.json([
    { line: 'Packaging line 1', controllers: 6 },
    { line: 'Packaging line 2', controllers: 6 }
  ]);
});

sockets.on('connection', (socket) => {
  const timer = setInterval(() => {
    socket.send(JSON.stringify({ line: 1, speed: 118 + Math.round(Math.random() * 4) }));
  }, 1000);
  socket.on('close', () => clearInterval(timer));
});

const port = Number(argv.port || process.env.PORT || 3100);
server.listen(port, () => console.log(`Zava Operator Console listening on ${port}`));
