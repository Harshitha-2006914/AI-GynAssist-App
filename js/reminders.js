// This file contains the logic for setting and displaying reminders.

document.addEventListener('DOMContentLoaded', function() {
    const reminderForm = document.getElementById('reminder-form');
    const reminderInput = document.getElementById('reminder-input');
    const reminderList = document.getElementById('reminder-list');

    // Load reminders from local storage
    loadReminders();

    // Add event listener for form submission
    reminderForm.addEventListener('submit', function(event) {
        event.preventDefault();
        addReminder(reminderInput.value);
        reminderInput.value = '';
    });

    function addReminder(reminder) {
        if (reminder) {
            const reminders = getReminders();
            reminders.push(reminder);
            saveReminders(reminders);
            displayReminders(reminders);
        }
    }

    function loadReminders() {
        const reminders = getReminders();
        displayReminders(reminders);
    }

    function getReminders() {
        const reminders = localStorage.getItem('reminders');
        return reminders ? JSON.parse(reminders) : [];
    }

    function saveReminders(reminders) {
        localStorage.setItem('reminders', JSON.stringify(reminders));
    }

    function displayReminders(reminders) {
        reminderList.innerHTML = '';
        reminders.forEach(function(reminder, index) {
            const li = document.createElement('li');
            li.textContent = reminder;
            reminderList.appendChild(li);
        });
    }
});