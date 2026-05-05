// backend/services/notificationService.js
const logger = require('../utils/logger'); //

const sortNotifications = (notifications) => {
    const weights = { 'Placement': 3, 'Result': 2, 'Event': 1 };

    return notifications.sort((a, b) => {
        const weightA = weights[a.Type] || 0;
        const weightB = weights[b.Type] || 0;

        if (weightB !== weightA) {
            return weightB - weightA; // Placement > Result > Event
        }
        return new Date(b.Timestamp) - new Date(a.Timestamp); // Latest first
    });
};

// Yeh line bahut zaruri hai
module.exports = { sortNotifications };