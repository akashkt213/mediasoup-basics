const fs = require("fs");
const https = require("https");
const express = require("express");
const mediasoup = require("mediasoup");
const app = express();
const socketIo = require("socket.io");
const createWorkers = require("./createWorkers");
const config = require("./config/config");

app.use(express.static("public"));

const key = fs.readFileSync("./config/create-cert-key.pem");
const cert = fs.readFileSync("./config/create-cert.pem");

const options = { key, cert };
const httpsServer = https.createServer(options, app);

const io = socketIo(httpsServer, {
  cors: [`https://localhost:${config.port}`],
});

// init workers, this is where our mediasoup workers will live.
let workers = null;
let router = null;
// initMediasoup gets mediasoup to do its thing
const initMediasoup = async () => {
  workers = await createWorkers();
  router = await workers[0].createRouter({
    mediaCodecs: config.routerMediaCodecs,
  });
};

initMediasoup(); // build our mediasoup server/sfu.

io.on("connect", (socket) => {
  socket.on("getRtpCapabilities", (cb) => {
    // cb is a callback to run, that will send data back to the client.
    cb(router.rtpCapabilities); 
  });
});

httpsServer.listen(config.port, () => {
  console.log(`Server is running on https://localhost:${config.port}`);
});
