const express = require('express');
const path = require('path');

const app = express();
let port = parseInt(process.env.PORT, 10) || 8000;

// Serve static pages directory
app.use(express.static(path.join(__dirname, 'pages')));

// Route mappings
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'index.html')));
app.get('/babbage', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'babbage.html')));
app.get('/berners-lee', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'berners-lee.html')));
app.get('/clarke', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'clarke.html')));
app.get('/hamilton', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'hamilton.html')));
app.get('/hopper', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'hopper.html')));
app.get('/lovelace', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'lovelace.html')));
app.get('/turing', (req, res) => res.sendFile(path.join(__dirname, 'pages', 'turing.html')));

app.use((req, res) => {
    res.status(404).send('Not found');
});

// Try to listen, and if port is in use, try the next ports up to 10 attempts.
function startServer(portToTry, attemptsLeft) {
    const server = app.listen(portToTry, () => {
        console.log(`Server listening on http://localhost:${portToTry}`);
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.warn(`Port ${portToTry} in use.`);
            server.close();
            if (attemptsLeft > 0) {
                const nextPort = portToTry + 1;
                console.log(`Trying port ${nextPort} (${attemptsLeft - 1} attempts left)...`);
                startServer(nextPort, attemptsLeft - 1);
            } else {
                console.error('No available ports found. Exiting.');
                process.exit(1);
            }
        } else {
            console.error('Server error:', err);
            process.exit(1);
        }
    });
}

startServer(port, 10);
