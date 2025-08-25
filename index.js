const fetch = require('node-fetch');
require('dotenv').config();

// Get configuration from environment variables
const API_URL = process.env.API_URL;
const API_HEADERS = process.env.API_HEADERS;
const CALL_INTERVAL_MS = process.env.CALL_INTERVAL_MS;

// Validate required environment variables
if (!API_URL) {
  console.error('Error: API_URL environment variable is required');
  process.exit(1);
}

if (!CALL_INTERVAL_MS) {
  console.error('Error: CALL_INTERVAL_MS environment variable is required');
  process.exit(1);
}

// Parse headers if provided
let headers = {};
if (API_HEADERS) {
  try {
    headers = JSON.parse(API_HEADERS);
  } catch (error) {
    console.error('Error: Invalid JSON in API_HEADERS environment variable');
    process.exit(1);
  }
}

const interval = parseInt(CALL_INTERVAL_MS, 10);
if (isNaN(interval) || interval <= 0) {
  console.error('Error: CALL_INTERVAL_MS must be a positive number');
  process.exit(1);
}

console.log(`Starting API heartbeat to ${API_URL} every ${interval}ms`);

// Function to make API call
async function makeApiCall() {
  const timestamp = new Date().toISOString();
  
  try {
    const response = await fetch(API_URL, { headers });
    console.log(`[${timestamp}] Status: ${response.status} ${response.statusText}`);
  } catch (error) {
    console.error(`[${timestamp}] Error: ${error.message}`);
  }
}

// Start the heartbeat
setInterval(makeApiCall, interval);

// Make the first call immediately
makeApiCall();
