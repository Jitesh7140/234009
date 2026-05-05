const express = require('express');
const cors = require('cors');
const logger = require('./utils/logger'); 
const { sortNotifications } = require('./services/notificationService');
const app = express();
app.use(cors()); 

app.get('/api/notifications', async (req, res) => {
    logger('API Hit: Fetching notifications');
    
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJqaXRlc2hfMjM0MDA5QHNhaXRtLmFjLmluIiwiZXhwIjoxNzc3OTczNjQ3LCJpYXQiOjE3Nzc5NzI3NDcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI2MTdiZGViYi02ZGExLTRjNjktYTZkMi1mOTI1ZjZiYjM0ZDgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJqaXRlc2gga3VtYXIiLCJzdWIiOiI5MDJhOGExNi1kNWJiLTQ2NWUtYjg0OS00MmZlNDI1ZDA4ZGIifSwiZW1haWwiOiJqaXRlc2hfMjM0MDA5QHNhaXRtLmFjLmluIiwibmFtZSI6ImppdGVzaCBrdW1hciIsInJvbGxObyI6IjIzNDAwOSIsImFjY2Vzc0NvZGUiOiJiZGt6RUgiLCJjbGllbnRJRCI6IjkwMmE4YTE2LWQ1YmItNDY1ZS1iODQ5LTQyZmU0MjVkMDhkYiIsImNsaWVudFNlY3JldCI6IktoblhqVEFWcGphSGZiaG0ifQ.6se3eY216UHoxJGXo70oA2ScSG1qislWBO_aFn7prw4"; // Aapka Bearer token yahan dalein

    try {
        const response = await fetch('http://20.207.122.201/evaluation-service/notifications', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        
        if (!response.ok) {
            const errorText = await response.text();
            logger(`API Error Status: ${response.status} - ${errorText}`, 'ERROR');
            return res.status(response.status).json({ error: 'External API Failed', details: errorText });
        }

        const rawData = await response.json();
        
        
        logger(`Data Received Successfully. Count: ${rawData.notifications?.length || 0}`);

        
        const notificationsList = rawData.notifications;

        if (!Array.isArray(notificationsList)) {
            logger("Error: Received data.notifications is not an array", "ERROR");
            return res.status(500).json({ error: "Invalid data format from API" });
        }

        
        const sortedData = sortNotifications(notificationsList);
        
        res.json(sortedData);

    } catch (error) {
        
        logger(`CRITICAL ERROR: ${error.stack}`, 'ERROR');
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    logger(`Backend server running on port ${PORT}`);
});