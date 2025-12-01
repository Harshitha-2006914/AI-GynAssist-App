// This file handles local storage operations for saving user data, reminders, and period tracking information.

const storage = {
    saveReminders: function(reminders) {
        localStorage.setItem('reminders', JSON.stringify(reminders));
    },
    
    getReminders: function() {
        const reminders = localStorage.getItem('reminders');
        return reminders ? JSON.parse(reminders) : [];
    },
    
    savePeriodData: function(lastPeriodDate) {
        localStorage.setItem('lastPeriodDate', lastPeriodDate);
    },
    
    getLastPeriodDate: function() {
        return localStorage.getItem('lastPeriodDate');
    },
    
    saveDietSelection: function(selection) {
        localStorage.setItem('dietSelection', selection);
    },
    
    getDietSelection: function() {
        return localStorage.getItem('dietSelection');
    }
};