import React from 'react';
import { WebView } from 'react-native-webview';
import { StyleSheet, View } from 'react-native';

export default function App() {
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
        <meta name="theme-color" content="#06b6d4">
        <title>Activity Tracker</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; color: #1a202c; }
          .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
          .navbar { background: rgba(255, 255, 255, 0.95); border-radius: 25px; padding: 20px 30px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
          .nav-brand { font-size: 1.5rem; font-weight: 700; color: #1a202c; }
          .nav-links { display: flex; gap: 15px; align-items: center; }
          .nav-btn { padding: 12px 24px; border: 1px solid rgba(255, 255, 255, 0.3); background: rgba(255, 255, 255, 0.8); border-radius: 30px; cursor: pointer; font-size: 0.9rem; font-weight: 600; color: #1a202c; }
          .nav-btn.active { background: rgba(26, 32, 44, 0.1); }
          .tab-content { display: none; }
          .tab-content.active { display: block; }
          .header { background: rgba(255, 255, 255, 0.9); border-radius: 20px; padding: 30px; margin-bottom: 30px; text-align: center; }
          .stats-overview { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 40px; }
          .stat-card { background: rgba(255, 255, 255, 0.95); border-radius: 20px; padding: 25px; display: flex; align-items: center; }
          .stat-icon { width: 60px; height: 60px; border-radius: 15px; display: flex; align-items: center; justify-content: center; margin-right: 20px; font-size: 1.5rem; color: white; background: linear-gradient(135deg, #06b6d4, #0891b2); }
          .main-content { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 40px; }
          .activity-form-section { background: rgba(255, 255, 255, 0.9); border-radius: 25px; padding: 35px; }
          .form-group { margin-bottom: 20px; }
          .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
          .form-group input, .form-group select, .form-group textarea { width: 100%; padding: 12px 15px; border: 1px solid rgba(26, 32, 44, 0.2); background: rgba(255, 255, 255, 0.8); border-radius: 10px; font-size: 1rem; color: #1a202c; }
          .btn-primary { background: linear-gradient(135deg, #667eea, #764ba2); color: white; border: none; padding: 16px 32px; border-radius: 15px; font-size: 1rem; font-weight: 700; cursor: pointer; width: 100%; }
          .btn-secondary { background: linear-gradient(135deg, #e53e3e, #c53030); color: white; border: none; padding: 15px 30px; border-radius: 10px; font-size: 1rem; font-weight: 600; cursor: pointer; }
          .activities-section { background: rgba(255, 255, 255, 0.9); border-radius: 20px; padding: 30px; }
          .activity-item { display: flex; align-items: center; padding: 25px; background: rgba(255, 255, 255, 0.9); border-radius: 20px; margin-bottom: 15px; }
          .activity-icon { margin-right: 20px; width: 50px; height: 50px; text-align: center; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-size: 2rem; }
          .activity-details { flex: 1; }
          .goals-section { background: rgba(255, 255, 255, 0.9); border-radius: 20px; padding: 30px; }
          .goals-grid { display: flex; flex-direction: column; gap: 20px; }
          .goal-item { padding: 20px; background: #f7fafc; border-radius: 15px; }
          .goal-header { display: flex; justify-content: space-between; margin-bottom: 10px; font-weight: 600; color: #1a202c; }
          .progress-bar { width: 100%; height: 8px; background: #e2e8f0; border-radius: 4px; overflow: hidden; }
          .progress-fill { height: 100%; background: linear-gradient(135deg, #06b6d4, #0891b2); border-radius: 4px; transition: width 0.3s ease; }
          .history-section { background: rgba(255, 255, 255, 0.9); border-radius: 20px; padding: 30px; }
          .fab { position: fixed; bottom: 30px; right: 30px; width: 60px; height: 60px; background: linear-gradient(135deg, #667eea, #764ba2); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.5rem; cursor: pointer; z-index: 1000; }
          @media (max-width: 768px) { .main-content { grid-template-columns: 1fr; } .form-row { grid-template-columns: 1fr; } .stats-overview { grid-template-columns: 1fr; } }
        </style>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    </head>
    <body>
        <div class="container">
            <nav class="navbar">
                <div class="nav-brand">
                    <i class="fas fa-tasks"></i> Daily Activity Tracker
                </div>
                <div class="nav-links">
                    <button class="nav-btn active" data-tab="dashboard"><i class="fas fa-tachometer-alt"></i> Dashboard</button>
                    <button class="nav-btn" data-tab="history"><i class="fas fa-history"></i> History</button>
                    <button class="nav-btn" data-tab="activity-types"><i class="fas fa-cogs"></i> Activity Types</button>
                </div>
            </nav>

            <div id="dashboard-tab" class="tab-content active">
                <header class="header">
                    <h1><i class="fas fa-tasks"></i> Daily Activity Tracker</h1>
                    <div class="date-display">
                        <span id="current-date">Today</span>
                    </div>
                </header>

                <section class="stats-overview">
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-check-circle"></i></div>
                        <div class="stat-info"><h3>0</h3><p>Tasks Completed</p></div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-clock"></i></div>
                        <div class="stat-info"><h3>0h</h3><p>Time Tracked</p></div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-list-ul"></i></div>
                        <div class="stat-info"><h3>0</h3><p>Total Activities</p></div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon"><i class="fas fa-trophy"></i></div>
                        <div class="stat-info"><h3>0%</h3><p>Productivity</p></div>
                    </div>
                </section>

                <div class="main-content">
                    <section class="activity-form-section">
                        <h2><i class="fas fa-plus-circle"></i> Add New Activity</h2>
                        <form class="activity-form">
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="activity-type">Activity Type</label>
                                    <select id="activity-type" required>
                                        <option value="">Select Activity</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Timer (Optional)</label>
                                    <div style="display: flex; gap: 10px; align-items: center;">
                                        <button type="button" id="toggle-timer" class="btn-secondary" style="padding: 8px 16px;">
                                            <i class="fas fa-play"></i> Start
                                        </button>
                                        <span id="timer-display" style="font-weight: bold; color: #1a202c;">00:00:00</span>
                                    </div>
                                </div>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="frequency">Frequency</label>
                                    <select id="frequency" required>
                                        <option value="">Select Frequency</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="completion-target">Number of Completion</label>
                                    <input type="number" id="completion-target" min="1" placeholder="Enter number" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label for="notes">Remarks (optional)</label>
                                <textarea id="notes" rows="3" placeholder="Activity details..."></textarea>
                            </div>
                            <button type="button" id="submit-activity" class="btn-primary">
                                <i class="fas fa-check"></i> Submit
                            </button>
                        </form>
                    </section>

                    <section class="activities-section">
                        <div class="section-header">
                            <h2><i class="fas fa-calendar-day"></i> Today's Activities</h2>
                        </div>
                        <div class="today-activities-list"></div>
                    </section>
                </div>

                <section class="goals-section">
                    <h2><i class="fas fa-target"></i> Daily Goals</h2>
                    <div class="goals-grid">
                        <div class="goal-item">
                            <div class="goal-header">
                                <span>Activities Completed</span>
                                <span>0 / 10</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 0%"></div>
                            </div>
                        </div>
                        <div class="goal-item">
                            <div class="goal-header">
                                <span>Productive Hours</span>
                                <span>0 / 8</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 0%"></div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <div id="history-tab" class="tab-content">
                <header class="header">
                    <h1><i class="fas fa-history"></i> Work History</h1>
                </header>
                <section class="history-section">
                    <div class="section-header">
                        <h2><i class="fas fa-history"></i> Activity History</h2>
                    </div>
                    <div class="history-list"></div>
                </section>
            </div>

            <div id="activity-types-tab" class="tab-content">
                <header class="header">
                    <h1><i class="fas fa-cogs"></i> Customize Your Activities</h1>
                </header>
                <div class="main-content">
                    <section class="activity-form-section">
                        <h2><i class="fas fa-plus-circle"></i> Add New Activity Type</h2>
                        <form class="activity-type-form">
                            <div class="form-group">
                                <label for="activity-name">Activity Name</label>
                                <input type="text" id="activity-name" placeholder="e.g., Code Review" required>
                            </div>
                            <div class="form-group">
                                <label for="activity-icon">Icon (Emoji) - Optional</label>
                                <input type="text" id="activity-icon" placeholder="e.g., 💻" maxlength="2">
                            </div>
                            <button type="submit" class="btn-primary">
                                <i class="fas fa-plus"></i> Add Activity Type
                            </button>
                        </form>
                    </section>
                    <section class="activities-section">
                        <div class="section-header">
                            <h2><i class="fas fa-list"></i> Current Activity Types</h2>
                        </div>
                        <div class="activity-types-list" id="activity-types-list"></div>
                    </section>
                    <section class="activity-form-section">
                        <h2><i class="fas fa-clock"></i> Manage Frequency Options</h2>
                        <form class="frequency-form">
                            <div class="form-group">
                                <label for="frequency-name">Frequency Option</label>
                                <input type="text" id="frequency-name" placeholder="e.g., Weekly" required>
                            </div>
                            <button type="submit" class="btn-primary">
                                <i class="fas fa-plus"></i> Add Frequency
                            </button>
                        </form>
                        <div class="frequency-list" id="frequency-list"></div>
                    </section>
                </div>
            </div>
        </div>

        <div class="fab" id="fab" title="Quick Add Activity">
            <i class="fas fa-plus"></i>
        </div>

        <script>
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
          let timerInterval = null;
          let startTime = null;
          let elapsedTime = 0;

          document.addEventListener('DOMContentLoaded', function() {
              loadData();
              setupEventListeners();
              updateCurrentDate();
          });

          function loadData() {
              const saved = localStorage.getItem('activityTrackerData');
              if (saved) {
                  const data = JSON.parse(saved);
                  activities = data.activities || [];
                  activityTypes = data.activityTypes || activityTypes;
                  frequencyOptions = data.frequencyOptions || frequencyOptions;
                  dailyGoals = data.dailyGoals || dailyGoals;
              }
              updateActivityDropdown();
              updateFrequencyDropdown();
              displayTodayActivities();
              displayHistory();
              displayActivityTypes();
              displayFrequencyOptions();
              updateStats();
          }

          function saveData() {
              const data = { activities, activityTypes, frequencyOptions, dailyGoals };
              localStorage.setItem('activityTrackerData', JSON.stringify(data));
          }

          function setupEventListeners() {
              document.querySelectorAll('.nav-btn').forEach(btn => {
                  btn.addEventListener('click', () => {
                      const tabName = btn.dataset.tab;
                      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                      document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
                      btn.classList.add('active');
                      document.getElementById(tabName + '-tab').classList.add('active');
                  });
              });

              document.getElementById('fab').addEventListener('click', () => {
                  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
                  document.querySelector('[data-tab="dashboard"]').classList.add('active');
                  document.getElementById('dashboard-tab').classList.add('active');
                  document.getElementById('activity-type').focus();
              });

              document.getElementById('submit-activity').addEventListener('click', submitActivity);
              document.getElementById('toggle-timer').addEventListener('click', toggleTimer);
              document.querySelector('.activity-type-form').addEventListener('submit', addActivityType);
              document.querySelector('.frequency-form').addEventListener('submit', addFrequency);
          }

          function submitActivity() {
              const type = document.getElementById('activity-type').value;
              const frequency = document.getElementById('frequency').value;
              const completionTarget = document.getElementById('completion-target').value;
              const notes = document.getElementById('notes').value;
              const timeSpent = document.getElementById('timer-display').textContent;
              
              if (!type || !frequency || !completionTarget) {
                  alert('Please fill all required fields');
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
              
              document.getElementById('activity-type').selectedIndex = 0;
              document.getElementById('frequency').selectedIndex = 0;
              document.getElementById('completion-target').value = '';
              document.getElementById('notes').value = '';
              
              if (timerInterval) clearInterval(timerInterval);
              timerInterval = null;
              startTime = null;
              elapsedTime = 0;
              document.getElementById('timer-display').textContent = '00:00:00';
              document.getElementById('toggle-timer').innerHTML = '<i class="fas fa-play"></i> Start';
              
              displayTodayActivities();
              displayHistory();
              updateStats();
          }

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
                      display.textContent = \`\${hours.toString().padStart(2, '0')}:\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
                  }, 1000);
                  btn.innerHTML = '<i class="fas fa-stop"></i> Stop';
              }
          }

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

          function displayTodayActivities() {
              const list = document.querySelector('.today-activities-list');
              const today = new Date().toISOString().split('T')[0];
              const todayActivities = activities.filter(a => a.date === today);
              
              if (todayActivities.length === 0) {
                  list.innerHTML = '<p style="text-align: center; color: #718096; padding: 20px;">No activities logged today.</p>';
                  return;
              }
              
              list.innerHTML = '';
              todayActivities.forEach(activity => {
                  const activityType = activityTypes.find(t => t.value === activity.type);
                  const item = document.createElement('div');
                  item.className = 'activity-item';
                  item.innerHTML = \`
                      <div class="activity-icon">\${activityType ? activityType.icon : '📋'}</div>
                      <div class="activity-details">
                          <h4>\${activityType ? activityType.name : activity.type}</h4>
                          <p>\${activity.frequency.charAt(0).toUpperCase() + activity.frequency.slice(1)} • \${activity.completionTarget} times</p>
                          <p>Time: \${activity.timeSpent}</p>
                      </div>
                  \`;
                  list.appendChild(item);
              });
          }

          function displayHistory() {
              const list = document.querySelector('.history-list');
              if (activities.length === 0) {
                  list.innerHTML = '<p style="text-align: center; color: #718096; padding: 20px;">No activities in history</p>';
                  return;
              }
              
              list.innerHTML = '';
              activities.slice(0, 10).forEach(activity => {
                  const activityType = activityTypes.find(t => t.value === activity.type);
                  const item = document.createElement('div');
                  item.className = 'activity-item';
                  item.innerHTML = \`
                      <div class="activity-icon">\${activityType ? activityType.icon : '📋'}</div>
                      <div class="activity-details">
                          <h4>\${activityType ? activityType.name : activity.type}</h4>
                          <p>\${new Date(activity.date).toLocaleDateString()}</p>
                      </div>
                  \`;
                  list.appendChild(item);
              });
          }

          function displayActivityTypes() {
              const list = document.getElementById('activity-types-list');
              list.innerHTML = '';
              activityTypes.forEach(type => {
                  const item = document.createElement('div');
                  item.className = 'activity-item';
                  item.innerHTML = \`
                      <div class="activity-icon">\${type.icon}</div>
                      <div class="activity-details">
                          <h4>\${type.name}</h4>
                          <p>\${type.value}</p>
                      </div>
                  \`;
                  list.appendChild(item);
              });
          }

          function displayFrequencyOptions() {
              const list = document.getElementById('frequency-list');
              list.innerHTML = '';
              frequencyOptions.forEach(freq => {
                  const item = document.createElement('div');
                  item.className = 'activity-item';
                  item.innerHTML = \`
                      <div class="activity-icon">🔄</div>
                      <div class="activity-details">
                          <h4>\${freq}</h4>
                      </div>
                  \`;
                  list.appendChild(item);
              });
          }

          function updateStats() {
              const today = new Date().toISOString().split('T')[0];
              const todayActivities = activities.filter(a => a.date === today);
              
              const activitiesCompleted = todayActivities.length;
              const tasksCompleted = todayActivities.reduce((total, activity) => total + activity.completionTarget, 0);
              const totalActivities = activities.length;
              const productivity = dailyGoals.activitiesTarget > 0 ? Math.round((activitiesCompleted / dailyGoals.activitiesTarget) * 100) : 0;
              
              const statCards = document.querySelectorAll('.stat-card');
              if (statCards.length >= 4) {
                  statCards[0].querySelector('.stat-info h3').textContent = tasksCompleted;
                  statCards[1].querySelector('.stat-info h3').textContent = '0h';
                  statCards[2].querySelector('.stat-info h3').textContent = totalActivities;
                  statCards[3].querySelector('.stat-info h3').textContent = productivity + '%';
              }
              
              const progressBars = document.querySelectorAll('.progress-fill');
              if (progressBars.length >= 2) {
                  progressBars[0].style.width = Math.min(productivity, 100) + '%';
                  progressBars[1].style.width = '0%';
              }
          }

          function addActivityType(e) {
              e.preventDefault();
              const name = document.getElementById('activity-name').value;
              const icon = document.getElementById('activity-icon').value || '📋';
              const value = name.toLowerCase().replace(/\\s+/g, '-');
              
              activityTypes.push({ name, icon, value });
              saveData();
              updateActivityDropdown();
              displayActivityTypes();
              
              document.getElementById('activity-name').value = '';
              document.getElementById('activity-icon').value = '';
          }

          function addFrequency(e) {
              e.preventDefault();
              const name = document.getElementById('frequency-name').value;
              
              if (!frequencyOptions.includes(name)) {
                  frequencyOptions.push(name);
                  saveData();
                  updateFrequencyDropdown();
                  displayFrequencyOptions();
              }
              
              document.getElementById('frequency-name').value = '';
          }

          function updateCurrentDate() {
              const currentDateEl = document.getElementById('current-date');
              if (currentDateEl) {
                  currentDateEl.textContent = new Date().toLocaleDateString('en-US', {
                      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                  });
              }
          }
        </script>
    </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        source={{ html: htmlContent }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={false}
        scrollEnabled={true}
        bounces={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06b6d4',
  },
  webview: {
    flex: 1,
  },
});