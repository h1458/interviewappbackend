import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (roomId) => {
    socket.join(roomId);
    console.log(`${socket.id} joined room ${roomId}`);
  });

  // When one user sends an offer
  socket.on("offer", (data) => {
    socket.to(data.roomId).emit("offer", data);
  });

  // When the second user replies with an answer
  socket.on("answer", (data) => {
    socket.to(data.roomId).emit("answer", data);
  });

  // Exchange ICE candidates
  socket.on("ice-candidate", (data) => {
    socket.to(data.roomId).emit("ice-candidate", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => console.log("🚀 Signaling server running on port 5000"));
