const http = require('http');

// Create server
const server = http.createServer((req, res) => {
    res.write("Hello Pratik, Server is running 🚀");
    res.end();
});

// Define port
const PORT = 3000;

// Start server
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
}); 