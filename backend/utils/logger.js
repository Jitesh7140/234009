// backend/utils/logger.js
const logger = (message) => {
    const logEntry = `[${new Date().toISOString()}] - ${message}`;
    process.stdout.write(logEntry + '\n'); 
};
module.exports = logger;