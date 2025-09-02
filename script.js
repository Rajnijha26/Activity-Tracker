// App data
let activities = [];
let activityTypes = [
    { name: 'Work Task', icon: '💼', value: 'work' },
    { name: 'Meeting', icon: '🤝', value: 'meeting' },
    { name: 'Study/Learning', icon: '📚', value: 'study' },
    { name: 'Code Review', icon: '💻', value: 'code-review' },
    { name: 'Documentation', icon: '📝', value: 'documentation' }
];
let frequencyOptions = ['Daily', 'Weekly', 'Monthly', 'Occasionally', 'One-time'];
let dailyGoals = { activitiesTarget: 10, hoursTarget: 8 };

// Timer variables
let timerInterval = null;
let startTime = null;
let elapsedTime = 0;

// Emoji mapping
const emojiMap = {
    'meeting': '🤝', 'call': '📞', 'work': '💼', 'task': '✅', 'study': '📚',
    'code': '💻', 'review': '👀', 'documentation': '📝', 'email': '📧'
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    setupEventListeners();
    updateCurrentDate();
});

// Load data from localStorage
function loadData() {
    const saved = localStorage.getItem('activityTrackerData');
    if (saved) {
        const data = JSON.parse(saved);
        activities = data.activities || [];
        activityTypes = data.activityTypes || activityTypes;
        frequencyOptions = data.frequencyOptions || frequencyOptions;
        dailyGoals = data.dailyGoals || dailyGoals;
        // Handle legacy data
        if (dailyGoals.tasksTarget && !dailyGoals.activitiesTarget) {
            dailyGoals.activitiesTarget = dailyGoals.tasksTarget;
            delete dailyGoals.tasksTarget;
        }
    }
    
    updateActivityDropdown();
    updateFrequencyDropdown();
    displayTodayActivities();
    displayHistory();
    displayActivityTypes();
    displayFrequencyOptions();
    updateStats();
}

// Save data to localStorage
function saveData() {
    const data = { activities, activityTypes, frequencyOptions, dailyGoals };
    localStorage.setItem('activityTrackerData', JSON.stringify(data));
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(tabName + '-tab').classList.add('active');
        });
    });

    // Floating Action Button
    document.getElementById('fab').addEventListener('click', () => {
        // Switch to dashboard tab
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        document.querySelector('[data-tab="dashboard"]').classList.add('active');
        document.getElementById('dashboard-tab').classList.add('active');
        
        // Scroll to activity form and add bounce animation
        const activityForm = document.querySelector('.activity-form-section');
        activityForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        activityForm.classList.add('bounce-in');
        
        // Focus on first input
        setTimeout(() => {
            document.getElementById('activity-type').focus();
            activityForm.classList.remove('bounce-in');
        }, 600);
    });

    // Submit activity
    document.getElementById('submit-activity').addEventListener('click', submitActivity);
    
    // Timer toggle
    document.getElementById('toggle-timer').addEventListener('click', toggleTimer);
    
    // Activity type form
    document.querySelector('.activity-type-form').addEventListener('submit', addActivityType);
    
    // Frequency form
    document.querySelector('.frequency-form').addEventListener('submit', addFrequency);
}

// Submit activity
function submitActivity() {
    const type = document.getElementById('activity-type').value;
    const frequency = document.getElementById('frequency').value;
    const completionTarget = document.getElementById('completion-target').value;
    const notes = document.getElementById('notes').value;
    const timeSpent = document.getElementById('timer-display').textContent;
    
    if (!type || !frequency || !completionTarget) {
        showErrorMessage('Please fill all required fields');
        return;
    }
    
    const activity = {
        id: Date.now(),
        type,
        frequency,
        completionTarget: parseInt(completionTarget),
        notes,
        timeSpent,
        startTime: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0]
    };
    
    activities.unshift(activity);
    saveData();
    
    // Reset form
    document.getElementById('activity-type').selectedIndex = 0;
    document.getElementById('frequency').selectedIndex = 0;
    document.getElementById('completion-target').value = '';
    document.getElementById('notes').value = '';
    
    // Reset timer
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    startTime = null;
    elapsedTime = 0;
    document.getElementById('timer-display').textContent = '00:00:00';
    document.getElementById('toggle-timer').innerHTML = '<i class="fas fa-play"></i> Start';
    
    displayTodayActivities();
    displayHistory();
    updateStats();
    
    // Show success message with animation
    showSuccessMessage('Activity submitted successfully!');
    
    // Add bounce animation to the new activity
    setTimeout(() => {
        const newActivity = document.querySelector('.today-activities-list .activity-item:first-child');
        if (newActivity) {
            newActivity.classList.add('bounce-in');
        }
    }, 100);
}

// Show success message
function showSuccessMessage(message) {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #48bb78, #38a169);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(72, 187, 120, 0.3);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Toggle timer
function toggleTimer() {
    const btn = document.getElementById('toggle-timer');
    const display = document.getElementById('timer-display');
    
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.innerHTML = '<i class="fas fa-play"></i> Start';
    } else {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            const totalSeconds = Math.floor(elapsedTime / 1000);
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            display.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
        btn.innerHTML = '<i class="fas fa-stop"></i> Stop';
    }
}

// Update dropdowns
function updateActivityDropdown() {
    const dropdown = document.getElementById('activity-type');
    dropdown.innerHTML = '<option value="">Select Activity</option>';
    activityTypes.forEach(type => {
        const option = document.createElement('option');
        option.value = type.value;
        option.textContent = type.name;
        dropdown.appendChild(option);
    });
}

function updateFrequencyDropdown() {
    const dropdown = document.getElementById('frequency');
    dropdown.innerHTML = '<option value="">Select Frequency</option>';
    frequencyOptions.forEach(freq => {
        const option = document.createElement('option');
        option.value = freq.toLowerCase();
        option.textContent = freq;
        dropdown.appendChild(option);
    });
}

// Display functions
function displayTodayActivities() {
    const list = document.querySelector('.today-activities-list');
    const today = new Date().toISOString().split('T')[0];
    const todayActivities = activities.filter(a => a.date === today);
    
    if (todayActivities.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #718096; padding: 20px;">No activities logged today. Use the + button to add your first activity!</p>';
        return;
    }
    
    list.innerHTML = '';
    todayActivities.forEach((activity, index) => {
        const activityType = activityTypes.find(t => t.value === activity.type);
        const item = document.createElement('div');
        item.className = 'activity-item fade-in';
        item.style.animationDelay = `${index * 0.1}s`;
        item.innerHTML = `
            <div class="activity-icon">${activityType ? activityType.icon : '📋'}</div>
            <div class="activity-details">
                <h4>${activityType ? activityType.name : activity.type}</h4>
                <p>${activity.frequency.charAt(0).toUpperCase() + activity.frequency.slice(1)} Frequency • Completed: ${activity.completionTarget} times</p>
                <p>Time Spent: ${activity.timeSpent}</p>
                <span class="activity-time">Submitted: ${activity.startTime}</span>
            </div>
            <div class="activity-actions">
                <button class="btn-icon" onclick="deleteActivity(${activity.id})" title="Delete Activity"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });
}

function displayHistory() {
    const list = document.querySelector('.history-list');
    const groupedActivities = {};
    
    activities.forEach(activity => {
        if (!groupedActivities[activity.date]) {
            groupedActivities[activity.date] = [];
        }
        groupedActivities[activity.date].push(activity);
    });
    
    if (Object.keys(groupedActivities).length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #718096; padding: 20px;">No activities in history</p>';
        return;
    }
    
    list.innerHTML = '';
    Object.keys(groupedActivities).sort().reverse().forEach(date => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        const formattedDate = new Date(date).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
        
        let activitiesHtml = '';
        groupedActivities[date].forEach(activity => {
            const activityType = activityTypes.find(t => t.value === activity.type);
            activitiesHtml += `
                <div class="activity-item">
                    <div class="activity-icon">${activityType ? activityType.icon : '📋'}</div>
                    <div class="activity-details">
                        <h4>${activityType ? activityType.name : activity.type}</h4>
                        <p>${activity.frequency.charAt(0).toUpperCase() + activity.frequency.slice(1)} Frequency • Completed: ${activity.completionTarget} times</p>
                        <p>Time Spent: ${activity.timeSpent}</p>
                        <span class="activity-time">Submitted: ${activity.startTime}</span>
                    </div>
                </div>
            `;
        });
        
        item.innerHTML = `
            <div class="history-date">${formattedDate}</div>
            <div class="history-activities">${activitiesHtml}</div>
        `;
        list.appendChild(item);
    });
}

function displayActivityTypes() {
    const list = document.getElementById('activity-types-list');
    list.innerHTML = '';
    activityTypes.forEach((type, index) => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-icon">${type.icon}</div>
            <div class="activity-details">
                <h4>${type.name}</h4>
                <p>Value: ${type.value}</p>
            </div>
            <div class="activity-actions">
                <button class="btn-icon" onclick="deleteActivityType(${index})"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });
}

function displayFrequencyOptions() {
    const list = document.getElementById('frequency-list');
    list.innerHTML = '';
    frequencyOptions.forEach((freq, index) => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-icon">🔄</div>
            <div class="activity-details">
                <h4>${freq}</h4>
                <p>Frequency option</p>
            </div>
            <div class="activity-actions">
                <button class="btn-icon" onclick="deleteFrequency(${index})"><i class="fas fa-trash"></i></button>
            </div>
        `;
        list.appendChild(item);
    });
}

// Update stats
function updateStats() {
    const today = new Date().toISOString().split('T')[0];
    const todayActivities = activities.filter(a => a.date === today);
    
    const activitiesCompleted = todayActivities.length;
    const tasksCompleted = todayActivities.reduce((total, activity) => total + activity.completionTarget, 0);
    const totalActivities = activities.length;
    
    // Calculate total time
    let totalSeconds = 0;
    todayActivities.forEach(activity => {
        if (activity.timeSpent && activity.timeSpent !== '00:00:00') {
            const [hours, minutes, seconds] = activity.timeSpent.split(':').map(Number);
            totalSeconds += hours * 3600 + minutes * 60 + seconds;
        }
    });
    
    const totalHours = Math.floor(totalSeconds / 3600);
    const totalMinutes = Math.floor((totalSeconds % 3600) / 60);
    const timeTracked = totalHours > 0 ? `${totalHours}h ${totalMinutes}m` : `${totalMinutes}m`;
    
    const productivity = dailyGoals.activitiesTarget > 0 ? Math.round((activitiesCompleted / dailyGoals.activitiesTarget) * 100) : 0;
    const hoursProgress = dailyGoals.hoursTarget > 0 ? Math.round((totalHours / dailyGoals.hoursTarget) * 100) : 0;
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length >= 4) {
        statCards[0].querySelector('.stat-info h3').textContent = tasksCompleted;
        statCards[1].querySelector('.stat-info h3').textContent = timeTracked || '0m';
        statCards[2].querySelector('.stat-info h3').textContent = totalActivities;
        statCards[3].querySelector('.stat-info h3').textContent = productivity + '%';
    }
    
    // Update progress bars
    const progressBars = document.querySelectorAll('.progress-fill');
    if (progressBars.length >= 2) {
        progressBars[0].style.width = Math.min(productivity, 100) + '%';
        progressBars[1].style.width = Math.min(hoursProgress, 100) + '%';
    }
    
    // Update goal headers
    const goalHeaders = document.querySelectorAll('.goal-header span:last-child');
    if (goalHeaders.length >= 2) {
        goalHeaders[0].textContent = `${activitiesCompleted} / ${dailyGoals.activitiesTarget}`;
        goalHeaders[1].textContent = `${totalHours} / ${dailyGoals.hoursTarget}`;
    }
}

// Add activity type
function addActivityType(e) {
    e.preventDefault();
    const name = document.getElementById('activity-name').value;
    let icon = document.getElementById('activity-icon').value;
    const value = name.toLowerCase().replace(/\s+/g, '-');
    
    if (!icon) {
        const nameLower = name.toLowerCase();
        let foundEmoji = null;
        for (const [key, emoji] of Object.entries(emojiMap)) {
            if (nameLower.includes(key)) {
                foundEmoji = emoji;
                break;
            }
        }
        icon = foundEmoji || name.split(' ').map(word => word.charAt(0).toUpperCase()).join('');
    }
    
    activityTypes.push({ name, icon, value });
    saveData();
    updateActivityDropdown();
    displayActivityTypes();
    
    document.getElementById('activity-name').value = '';
    document.getElementById('activity-icon').value = '';
    showSuccessMessage('Activity type added successfully!');
}

// Add frequency
function addFrequency(e) {
    e.preventDefault();
    const name = document.getElementById('frequency-name').value;
    
    if (!frequencyOptions.includes(name)) {
        frequencyOptions.push(name);
        saveData();
        updateFrequencyDropdown();
        displayFrequencyOptions();
        showSuccessMessage('Frequency option added successfully!');
    } else {
        showErrorMessage('This frequency option already exists!');
    }
    
    document.getElementById('frequency-name').value = '';
}

// Delete functions
function deleteActivity(id) {
    activities = activities.filter(a => a.id !== id);
    saveData();
    displayTodayActivities();
    displayHistory();
    updateStats();
}

function deleteActivityType(index) {
    activityTypes.splice(index, 1);
    saveData();
    updateActivityDropdown();
    displayActivityTypes();
}

function deleteFrequency(index) {
    frequencyOptions.splice(index, 1);
    saveData();
    updateFrequencyDropdown();
    displayFrequencyOptions();
}

// Show error message
function showErrorMessage(message) {
    const notification = document.createElement('div');
    notification.className = 'error-notification';
    notification.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #e53e3e, #c53030);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(229, 62, 62, 0.3);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Update current date
function updateCurrentDate() {
    const currentDateEl = document.getElementById('current-date');
    if (currentDateEl) {
        currentDateEl.textContent = new Date().toLocaleDateString('en-US', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });
    }
}