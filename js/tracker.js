// Health Tracker Variables
let waterCount = 0;
let exerciseCount = 0;
let walkingCount = 0;
let runningCount = 0;

let weeklyWater = 0;
let weeklyExercise = 0;
let weeklyWalking = 0;
let weeklyRunning = 0;

// Initialize tracker on page load
document.addEventListener('DOMContentLoaded', function() {
    loadTrackerData();
    updateAllProgress();
    updateWeeklySummary();
});

// Water Tracker Functions
function addWater() {
    if (waterCount < 8) {
        waterCount++;
        weeklyWater++;
        updateWaterProgress();
        updateWeeklySummary();
        saveTrackerData();
    }
}

function removeWater() {
    if (waterCount > 0) {
        waterCount--;
        weeklyWater--;
        updateWaterProgress();
        updateWeeklySummary();
        saveTrackerData();
    }
}

function updateWaterProgress() {
    const waterProgress = document.getElementById('waterProgress');
    const waterCountElement = document.getElementById('waterCount');
    
    if (waterProgress && waterCountElement) {
        const percentage = (waterCount / 8) * 100;
        waterProgress.style.width = percentage + '%';
        waterCountElement.textContent = waterCount + '/8';
    }
}

// Exercise Tracker Functions
function addExercise(minutes) {
    exerciseCount += minutes;
    weeklyExercise += minutes;
    updateExerciseProgress();
    updateWeeklySummary();
    saveTrackerData();
}

function removeExercise(minutes) {
    if (exerciseCount >= minutes) {
        exerciseCount -= minutes;
        weeklyExercise -= minutes;
        updateExerciseProgress();
        updateWeeklySummary();
        saveTrackerData();
    }
}

function updateExerciseProgress() {
    const exerciseProgress = document.getElementById('exerciseProgress');
    const exerciseCountElement = document.getElementById('exerciseCount');
    
    if (exerciseProgress && exerciseCountElement) {
        const percentage = Math.min((exerciseCount / 30) * 100, 100);
        exerciseProgress.style.width = percentage + '%';
        exerciseCountElement.textContent = exerciseCount + '/30 دقيقة';
    }
}

// Walking Tracker Functions
function addWalking(km) {
    walkingCount += km;
    weeklyWalking += km;
    updateWalkingProgress();
    updateWeeklySummary();
    saveTrackerData();
}

function removeWalking(km) {
    if (walkingCount >= km) {
        walkingCount -= km;
        weeklyWalking -= km;
        updateWalkingProgress();
        updateWeeklySummary();
        saveTrackerData();
    }
}

function updateWalkingProgress() {
    const walkingProgress = document.getElementById('walkingProgress');
    const walkingCountElement = document.getElementById('walkingCount');
    
    if (walkingProgress && walkingCountElement) {
        const percentage = Math.min((walkingCount / 10) * 100, 100);
        walkingProgress.style.width = percentage + '%';
        walkingCountElement.textContent = walkingCount + '/10 كم';
    }
}

// Running Tracker Functions
function addRunning(km) {
    runningCount += km;
    weeklyRunning += km;
    updateRunningProgress();
    updateWeeklySummary();
    saveTrackerData();
}

function removeRunning(km) {
    if (runningCount >= km) {
        runningCount -= km;
        weeklyRunning -= km;
        updateRunningProgress();
        updateWeeklySummary();
        saveTrackerData();
    }
}

function updateRunningProgress() {
    const runningProgress = document.getElementById('runningProgress');
    const runningCountElement = document.getElementById('runningCount');
    
    if (runningProgress && runningCountElement) {
        const percentage = Math.min((runningCount / 5) * 100, 100);
        runningProgress.style.width = percentage + '%';
        runningCountElement.textContent = runningCount + '/5 كم';
    }
}

// Update all progress bars
function updateAllProgress() {
    updateWaterProgress();
    updateExerciseProgress();
    updateWalkingProgress();
    updateRunningProgress();
}

// Weekly Summary Functions
function updateWeeklySummary() {
    const weeklyWaterElement = document.getElementById('weeklyWater');
    const weeklyExerciseElement = document.getElementById('weeklyExercise');
    const weeklyWalkingElement = document.getElementById('weeklyWalking');
    const weeklyRunningElement = document.getElementById('weeklyRunning');
    
    if (weeklyWaterElement) weeklyWaterElement.textContent = weeklyWater;
    if (weeklyExerciseElement) weeklyExerciseElement.textContent = weeklyExercise;
    if (weeklyWalkingElement) weeklyWalkingElement.textContent = weeklyWalking;
    if (weeklyRunningElement) weeklyRunningElement.textContent = weeklyRunning;
}

// Reset Functions
function resetDaily() {
    waterCount = 0;
    exerciseCount = 0;
    walkingCount = 0;
    runningCount = 0;
    
    updateAllProgress();
    saveTrackerData();
    
    alert('تم إعادة تعيين البيانات اليومية بنجاح!');
}

function resetWeekly() {
    weeklyWater = 0;
    weeklyExercise = 0;
    weeklyWalking = 0;
    weeklyRunning = 0;
    
    updateWeeklySummary();
    saveTrackerData();
    
    alert('تم إعادة تعيين البيانات الأسبوعية بنجاح!');
}

// Data Persistence
function saveTrackerData() {
    const trackerData = {
        waterCount,
        exerciseCount,
        walkingCount,
        runningCount,
        weeklyWater,
        weeklyExercise,
        weeklyWalking,
        weeklyRunning,
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('wiqayaTrackerData', JSON.stringify(trackerData));
}

function loadTrackerData() {
    const savedData = localStorage.getItem('wiqayaTrackerData');
    
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            const lastUpdated = new Date(data.lastUpdated);
            const now = new Date();
            const daysDiff = Math.floor((now - lastUpdated) / (1000 * 60 * 60 * 24));
            
            // Reset daily data if it's a new day
            if (daysDiff >= 1) {
                waterCount = 0;
                exerciseCount = 0;
                walkingCount = 0;
                runningCount = 0;
            } else {
                waterCount = data.waterCount || 0;
                exerciseCount = data.exerciseCount || 0;
                walkingCount = data.walkingCount || 0;
                runningCount = data.runningCount || 0;
            }
            
            // Reset weekly data if it's a new week
            if (daysDiff >= 7) {
                weeklyWater = 0;
                weeklyExercise = 0;
                weeklyWalking = 0;
                weeklyRunning = 0;
            } else {
                weeklyWater = data.weeklyWater || 0;
                weeklyExercise = data.weeklyExercise || 0;
                weeklyWalking = data.weeklyWalking || 0;
                weeklyRunning = data.weeklyRunning || 0;
            }
            
        } catch (error) {
            console.error('Error loading tracker data:', error);
        }
    }
}

// Auto-save every 30 seconds
setInterval(saveTrackerData, 30000);

// Export functions for global access
window.addWater = addWater;
window.removeWater = removeWater;
window.addExercise = addExercise;
window.removeExercise = removeExercise;
window.addWalking = addWalking;
window.removeWalking = removeWalking;
window.addRunning = addRunning;
window.removeRunning = removeRunning;
window.resetDaily = resetDaily;
window.resetWeekly = resetWeekly; 