const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

let onlineUsers = 0;
let chatHistory = []; // Historial básico en memoria

io.on('connection', (socket) => {
  onlineUsers++;
  console.log(`🟢 Usuario conectado: ${socket.id}`);

  // 1. Notificar conexión y actualizar contador
  io.emit('updateUserCount', onlineUsers);
  
  // 2. Enviar historial al nuevo usuario
  socket.emit('loadHistory', chatHistory);

  // 3. Escuchar nuevos mensajes
  socket.on('chat', (data) => {
    const messagePayload = {
      user: data.user,
      text: data.text,
      color: data.color,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    chatHistory.push(messagePayload);
    if(chatHistory.length > 50) chatHistory.shift(); // Limitar historial
    
    io.emit('chat', messagePayload);
  });

  // 4. Desconexión
  socket.on('disconnect', () => {
    onlineUsers--;
    io.emit('updateUserCount', onlineUsers);
    console.log(`🔴 Usuario desconectado: ${socket.id}`);
  });
});

server.listen(3000, () => console.log('🚀 Server en http://localhost:3000'));