// Health tracking variables with local storage
        let waterCount = parseInt(localStorage.getItem('waterCount')) || 0;
        let exerciseMinutes = parseInt(localStorage.getItem('exerciseMinutes')) || 0;
        let walkingKm = parseFloat(localStorage.getItem('walkingKm')) || 0;
        let runningKm = parseFloat(localStorage.getItem('runningKm')) || 0;
        
        // Weekly totals
        let weeklyWater = parseInt(localStorage.getItem('weeklyWater')) || 0;
        let weeklyExercise = parseInt(localStorage.getItem('weeklyExercise')) || 0;
        let weeklyWalking = parseFloat(localStorage.getItem('weeklyWalking')) || 0;
        let weeklyRunning = parseFloat(localStorage.getItem('weeklyRunning')) || 0;

        // Achievement system
        const achievements = {
            water: [
                { count: 4, message: "نصف الطريق! 💧", achieved: false },
                { count: 8, message: "مبروك! هدف الماء مكتمل! 🎉", achieved: false }
            ],
            exercise: [
                { count: 15, message: "بداية رائعة! 💪", achieved: false },
                { count: 30, message: "هدف التمرين مكتمل! 🏆", achieved: false }
            ],
            walking: [
                { count: 5, message: "نصف المسافة! 🚶‍♂️", achieved: false },
                { count: 10, message: "هدف المشي مكتمل! 🎯", achieved: false }
            ],
            running: [
                { count: 2.5, message: "بداية قوية! 🏃‍♂️", achieved: false },
                { count: 5, message: "هدف الجري مكتمل! ⚡", achieved: false }
            ]
        };

        // Page navigation
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => page.classList.add('hidden'));
            
            // Show selected page
            const targetPage = document.getElementById(pageId + 'Page');
            if (targetPage) {
                targetPage.classList.remove('hidden');
                targetPage.classList.add('active');
            }
            
            // Close mobile menu
            document.getElementById('mobileMenu').classList.add('hidden');
        }

        // Mobile menu toggle
        function toggleMobileMenu() {
            const mobileMenu = document.getElementById('mobileMenu');
            mobileMenu.classList.toggle('hidden');
        }

        // Save data to localStorage
        function saveData() {
            localStorage.setItem('waterCount', waterCount);
            localStorage.setItem('exerciseMinutes', exerciseMinutes);
            localStorage.setItem('walkingKm', walkingKm);
            localStorage.setItem('runningKm', runningKm);
            localStorage.setItem('weeklyWater', weeklyWater);
            localStorage.setItem('weeklyExercise', weeklyExercise);
            localStorage.setItem('weeklyWalking', weeklyWalking);
            localStorage.setItem('weeklyRunning', weeklyRunning);
        }

        // Show achievement notification
        function showAchievement(message) {
            // Create achievement popup
            const achievement = document.createElement('div');
            achievement.className = 'fixed top-24 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl z-50 transform translate-x-full transition-transform duration-500';
            achievement.innerHTML = `
                <div class="flex items-center">
                    <i class="fas fa-trophy text-yellow-300 text-xl ml-3 animate-bounce"></i>
                    <div>
                        <div class="font-bold">إنجاز جديد!</div>
                        <div class="text-sm">${message}</div>
                    </div>
                </div>
            `;
            
            document.body.appendChild(achievement);
            
            // Animate in
            setTimeout(() => {
                achievement.classList.remove('translate-x-full');
            }, 100);
            
            // Animate out and remove
            setTimeout(() => {
                achievement.classList.add('translate-x-full');
                setTimeout(() => {
                    document.body.removeChild(achievement);
                }, 500);
            }, 3000);
        }

        // Check achievements
        function checkAchievements(type, currentValue) {
            achievements[type].forEach(achievement => {
                if (currentValue >= achievement.count && !achievement.achieved) {
                    achievement.achieved = true;
                    showAchievement(achievement.message);
                }
            });
        }

        // Animate counter
        function animateCounter(elementId, targetValue, suffix = '') {
            const element = document.getElementById(elementId);
            const startValue = parseInt(element.textContent) || 0;
            const duration = 500;
            const startTime = performance.now();
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const currentValue = Math.floor(startValue + (targetValue - startValue) * progress);
                
                element.textContent = currentValue + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }
            
            requestAnimationFrame(updateCounter);
        }

        // Water tracking with enhanced features
        function addWater() {
            if (waterCount < 8) {
                waterCount++;
                weeklyWater++;
                updateWaterDisplay();
                updateWeeklyDisplay();
                checkAchievements('water', waterCount);
                saveData();
                
                // Add visual feedback
                const button = event.target;
                button.classList.add('animate-pulse');
                setTimeout(() => button.classList.remove('animate-pulse'), 200);
            } else {
                showNotification('لقد وصلت للهدف اليومي! 🎉', 'success');
            }
        }

        function removeWater() {
            if (waterCount > 0) {
                waterCount--;
                weeklyWater = Math.max(0, weeklyWater - 1);
                updateWaterDisplay();
                updateWeeklyDisplay();
                saveData();
            }
        }

        function updateWaterDisplay() {
            const countElement = document.getElementById('waterCount');
            countElement.textContent = `${waterCount}/8`;
            
            const percentage = (waterCount / 8) * 100;
            const progressBar = document.getElementById('waterProgress');
            progressBar.style.width = `${percentage}%`;
            
            // Change color based on progress
            if (percentage >= 100) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full';
            } else if (percentage >= 50) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-blue-400 to-blue-600 h-4 rounded-full';
            } else {
                progressBar.className = 'progress-bar bg-blue-500 h-4 rounded-full';
            }
        }

        // Exercise tracking with enhanced features
        function addExercise(minutes) {
            const newTotal = Math.min(exerciseMinutes + minutes, 60); // Increased limit
            exerciseMinutes = newTotal;
            weeklyExercise += minutes;
            updateExerciseDisplay();
            updateWeeklyDisplay();
            checkAchievements('exercise', exerciseMinutes);
            saveData();
            
            // Visual feedback
            const button = event.target;
            button.classList.add('scale-95');
            setTimeout(() => button.classList.remove('scale-95'), 150);
        }

        function removeExercise(minutes) {
            if (exerciseMinutes >= minutes) {
                exerciseMinutes -= minutes;
                weeklyExercise = Math.max(0, weeklyExercise - minutes);
                updateExerciseDisplay();
                updateWeeklyDisplay();
                saveData();
            }
        }

        function updateExerciseDisplay() {
            document.getElementById('exerciseCount').textContent = `${exerciseMinutes}/30 دقيقة`;
            const percentage = (exerciseMinutes / 30) * 100;
            const progressBar = document.getElementById('exerciseProgress');
            progressBar.style.width = `${Math.min(percentage, 100)}%`;
            
            // Change color based on progress
            if (percentage >= 100) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full';
            } else if (percentage >= 50) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-green-400 to-green-500 h-4 rounded-full';
            } else {
                progressBar.className = 'progress-bar bg-green-500 h-4 rounded-full';
            }
        }

        // Walking tracking with enhanced features
        function addWalking(km) {
            walkingKm = Math.min(walkingKm + km, 20); // Increased limit
            weeklyWalking += km;
            updateWalkingDisplay();
            updateWeeklyDisplay();
            checkAchievements('walking', walkingKm);
            saveData();
        }

        function removeWalking(km) {
            if (walkingKm >= km) {
                walkingKm -= km;
                weeklyWalking = Math.max(0, weeklyWalking - km);
                updateWalkingDisplay();
                updateWeeklyDisplay();
                saveData();
            }
        }

        function updateWalkingDisplay() {
            document.getElementById('walkingCount').textContent = `${walkingKm}/10 كم`;
            const percentage = (walkingKm / 10) * 100;
            const progressBar = document.getElementById('walkingProgress');
            progressBar.style.width = `${Math.min(percentage, 100)}%`;
            
            if (percentage >= 100) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full';
            } else if (percentage >= 50) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-orange-400 to-orange-500 h-4 rounded-full';
            } else {
                progressBar.className = 'progress-bar bg-orange-500 h-4 rounded-full';
            }
        }

        // Running tracking with enhanced features
        function addRunning(km) {
            runningKm = Math.min(runningKm + km, 10); // Increased limit
            weeklyRunning += km;
            updateRunningDisplay();
            updateWeeklyDisplay();
            checkAchievements('running', runningKm);
            saveData();
        }

        function removeRunning(km) {
            if (runningKm >= km) {
                runningKm -= km;
                weeklyRunning = Math.max(0, weeklyRunning - km);
                updateRunningDisplay();
                updateWeeklyDisplay();
                saveData();
            }
        }

        function updateRunningDisplay() {
            document.getElementById('runningCount').textContent = `${runningKm}/5 كم`;
            const percentage = (runningKm / 5) * 100;
            const progressBar = document.getElementById('runningProgress');
            progressBar.style.width = `${Math.min(percentage, 100)}%`;
            
            if (percentage >= 100) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full';
            } else if (percentage >= 50) {
                progressBar.className = 'progress-bar bg-gradient-to-r from-red-400 to-red-500 h-4 rounded-full';
            } else {
                progressBar.className = 'progress-bar bg-red-500 h-4 rounded-full';
            }
        }

        // Update weekly display with animation
        function updateWeeklyDisplay() {
            animateCounter('weeklyWater', weeklyWater);
            animateCounter('weeklyExercise', weeklyExercise);
            animateCounter('weeklyWalking', weeklyWalking);
            animateCounter('weeklyRunning', weeklyRunning);
        }

        // Reset daily counters
        function resetDaily() {
            if (confirm('هل تريد إعادة تعيين العدادات اليومية؟')) {
                waterCount = 0;
                exerciseMinutes = 0;
                walkingKm = 0;
                runningKm = 0;
                
                updateWaterDisplay();
                updateExerciseDisplay();
                updateWalkingDisplay();
                updateRunningDisplay();
                saveData();
                
                showNotification('تم إعادة تعيين العدادات اليومية', 'info');
            }
        }

        // Reset weekly counters
        function resetWeekly() {
            if (confirm('هل تريد إعادة تعيين العدادات الأسبوعية؟')) {
                weeklyWater = 0;
                weeklyExercise = 0;
                weeklyWalking = 0;
                weeklyRunning = 0;
                
                updateWeeklyDisplay();
                saveData();
                
                showNotification('تم إعادة تعيين العدادات الأسبوعية', 'info');
            }
        }

        // Show notification
        function showNotification(message, type = 'info') {
            const colors = {
                success: 'from-green-500 to-emerald-600',
                error: 'from-red-500 to-red-600',
                info: 'from-blue-500 to-blue-600',
                warning: 'from-yellow-500 to-orange-600'
            };
            
            const notification = document.createElement('div');
            notification.className = `fixed top-24 left-6 bg-gradient-to-r ${colors[type]} text-white px-6 py-4 rounded-xl shadow-2xl z-50 transform -translate-x-full transition-transform duration-500`;
            notification.innerHTML = `
                <div class="flex items-center">
                    <i class="fas fa-info-circle ml-3"></i>
                    <span>${message}</span>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.remove('-translate-x-full');
            }, 100);
            
            setTimeout(() => {
                notification.classList.add('-translate-x-full');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        }

        // Login form handler
        function handleLogin(event) {
            event.preventDefault();
            alert('تم تسجيل الدخول بنجاح! هذا مجرد نموذج تجريبي.');
            showPage('home');
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            showPage('home');
            updateWaterDisplay();
            updateExerciseDisplay();
            updateWalkingDisplay();
            updateRunningDisplay();
            updateWeeklyDisplay();
        });

        // Add smooth scrolling and animations
        window.addEventListener('scroll', function() {
            const elements = document.querySelectorAll('.card-hover');
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('animate-slide-in');
                }
            });
        });
    

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'96f86c46844fe28a',t:'MTc1NTI1ODA4Ny4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();