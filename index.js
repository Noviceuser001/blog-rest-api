const http = require("http");
const app = require("./app");

const {port} = require("./config/keys");

// create server

const server = http.createServer(app);

// listen the server
server.listen(port,() => console.log(`Server is running on port ${port}`));
