const os = require("os");
const totalCores = os.cpus().length;
console.log(totalCores);
const config = require("./config/config");
const mediaSoup = require("mediasoup");

const createWorkers = () =>
  new Promise(async (resolve, reject) => {
    let workers = [];

    for (let i = 0; i < 1; i++) {
      const worker = await mediaSoup.createWorker({
        //rtc min and max are just arbitrary port ranges for mediasoup to use for its RTP connections
        // usefull for firewall settings
        rtcMinPort: config.workerSettings.rtcMinPort,
        rtcMaxPort: config.workerSettings.rtcMaxPort,
        logLevel: config.workerSettings.logLevel,
        logTags: config.workerSettings.logTags,
      });
      worker.on("died", () => {
        console.log("worker has died");
        process.exit(1); // if a worker dies, kill the app
      });
      workers.push(worker);
    }

    resolve(workers);
  });

module.exports = createWorkers;
