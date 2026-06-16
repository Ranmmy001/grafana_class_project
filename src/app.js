'use strict';   //(track and catch errors)

const express = require('express');  //(Loads the Express library and create a web server)

const client = require('prom-client');  //(Loads the Prometheus client library and manage metrics)
                //(A metric is a measurement on number of requests, cpu usage, memory usage n response time)

const app = express();   //(Creates an Express application and build the actual web server)

const PORT = process.env.PORT || 3000;  //(Sets the port number for your application and tells the server where to listen for request)
                        // ( the operator || "Use the port if it exists, otherwise use it .")


// ── 1. Create a Prometheus Registry


const register = new client.Registry();  // create a registry object storage box for metrics

client.collectDefaultMetrics({ register });  //“collect standard Node.js + system metrics and store them inside registry.”


// ── 2. Define Custom Metrics


//i: Counter: tracks every HTTP request this server handles

const httpRequestCounter = new client.Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status'],
    registers: [register],

});

//ii:// Histogram: measures how long each request takes (in seconds)

const httpRequestDuration = new client.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status'],
    buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5],
    registers: [register],

});

//iii:// Gauge: tracks a business metric - active users (simulated)

const activeUsers = new client.Gauge({
    name: 'active_users_current',
    help: 'Current number of active users (simulated)',
    registers: [register],

});

//3:Middleware: record metrics on every request
//measures every request to the server,res time,succd or faild.

app.use((req, res, next) => {
  const end = httpRequestDuration.startTimer();

  res.on('finish', () => {
    const labels = {
      method: req.method,
      route: req.route?.path || req.path, // use path if available otherwise use the defined
      status: res.statusCode,
    };

    httpRequestCounter.inc(labels);
    end(labels);
  });

  next();
});


//4. Application Routes


// Home route; output message in json form:
app.get('/', (req, res) => {
res.json({ message: 'Hello from Grafana Demo!', timestamp: Date.now() });
});


//user request route; delay for 200ms bfor res.
app.get('/api/users', (req, res) => {
setTimeout(() => {
res.json({ users: ['Alice', 'Bob', 'Charlie'] });
}, Math.random() * 200);});


//slow route intentionally delay for calculated time;min-500ms,max 2500ms
app.get('/api/slow', (req, res) => {
setTimeout(() => {
res.json({ message: 'This was slow on purpose' });
}, Math.random() * 2000 + 500);
});


//erroe route; endpoint always retuns an error with statuscode(500):Internal Server Error
app.get('/api/error', (req, res) => {
res.status(500).json({ error: 'Simulated internal server error' });
});



// 5. The /metrics Endpoint
// Prometheus will scrape this URL every 15 seconds.


// create a special URL for Prom to collect data
app.get('/metrics', async (req, res) => {
    try {
        res.set('Content-Type', register.contentType); //Prom metric format not json
        res.end(await register.metrics()); // collect all stored data,wait for readiness and send to Prom
} 
    catch (err) {
        res.status(500).end(err.message); //if anythn goes wrong,send error message;(500)
}
});
// Simulate live active users changing every 30 seconds
setInterval(() => {
    activeUsers.set(Math.floor(Math.random() * 100)); //genarate random num;0-99 for the users
}, 30000);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Metrics available at http://localhost:${PORT}/metrics`);
});

