let socket = null;
let device = null;

const initConnect = () => {
  console.log("first");
  socket = io(`https://localhost:3000`);
  connectButton.innerHTML = "Connecting...";
  connectButton.disabled = true;
  addSocketListeners();
};

const deviceSetup = async () => {
  console.log("mediasoupClient", mediasoupClient);
  // 
  device = new mediasoupClient.Device();
  // emitWithAck sends an event to the server and waits for an acknowledgment response
  // we need to get the rtpCapabilities from the server to load the device
  const rtpCapabilities = await socket.emitWithAck("getRtpCapabilities");
  console.log(rtpCapabilities)
  // load the device with the router rtpCapabilities
  await device.load({ routerRtpCapabilities: rtpCapabilities });
  console.log("device.loaded", device.loaded);
};

function addSocketListeners() {
  socket.on("connect", () => {
    connectButton.innerHTML = "Connected";
    deviceButton.disabled = false;
  });
}
