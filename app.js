// ========================================
// APP STATE MANAGEMENT
// ========================================

const AppState = {
    currentView: 'home',
    currentLanguage: null,
    currentTopic: null,
    currentLesson: null,
    currentExerciseIndex: 0,
    userData: null,
    
    init() {
        this.loadUserData();
        this.updateProgress();
    },
    
    loadUserData() {
        const saved = localStorage.getItem('codelearn_userdata');
        if (saved) {
            this.userData = JSON.parse(saved);
        } else {
            this.userData = {
                stats: {
                    totalExercises: 0,
                    correctAnswers: 0,
                    lessonsCompleted: 0,
                    streakDays: 0,
                    lastVisit: new Date().toDateString()
                },
                progress: {
                    php: {
                        completedLessons: [],
                        completedExercises: [],
                        topicProgress: {}
                    }
                }
            };
            this.saveUserData();
        }
        
        // Update streak
        this.updateStreak();
    },
    
    saveUserData() {
        localStorage.setItem('codelearn_userdata', JSON.stringify(this.userData));
        this.updateProgress();
    },
    
    updateStreak() {
        const today = new Date().toDateString();
        const lastVisit = this.userData.stats.lastVisit;
        
        if (lastVisit === today) {
            return; // Already visited today
        }
        
        const lastDate = new Date(lastVisit);
        const todayDate = new Date(today);
        const diffTime = todayDate - lastDate;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            // Consecutive day
            this.userData.stats.streakDays++;
        } else if (diffDays > 1) {
            // Streak broken
            this.userData.stats.streakDays = 1;
        }
        
        this.userData.stats.lastVisit = today;
        this.saveUserData();
    },
    
    markLessonCompleted(language, lessonId) {
        if (!this.userData.progress[language].completedLessons.includes(lessonId)) {
            this.userData.progress[language].completedLessons.push(lessonId);
            this.userData.stats.lessonsCompleted++;
            this.saveUserData();
            showToast('✅ Lezione completata!');
        }
    },
    
    markExerciseCompleted(language, exerciseId, isCorrect) {
        this.userData.stats.totalExercises++;
        if (isCorrect) {
            this.userData.stats.correctAnswers++;
        }
        
        if (!this.userData.progress[language].completedExercises.includes(exerciseId)) {
            this.userData.progress[language].completedExercises.push(exerciseId);
        }
        
        this.saveUserData();
    },
    
    updateProgress() {
        // Update PHP progress bar
        const phpData = coursesData.php;
        let totalLessons = 0;
        let completedCount = 0;
        
        phpData.topics.forEach(topic => {
            if (topic.lessons) {
                totalLessons += topic.lessons.length;
                topic.lessons.forEach(lesson => {
                    if (this.userData.progress.php.completedLessons.includes(lesson.id)) {
                        completedCount++;
                    }
                });
            }
            if (topic.exercises) {
                totalLessons += topic.exercises.length;
                topic.exercises.forEach(exercise => {
                    if (this.userData.progress.php.completedExercises.includes(exercise.id)) {
                        completedCount++;
                    }
                });
            }
        });
        
        const percentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
        
        const progressBar = document.getElementById('progressPhp');
        const progressText = document.getElementById('progressTextPhp');
        
        if (progressBar && progressText) {
            progressBar.style.width = percentage + '%';
            progressText.textContent = percentage + '% completato';
        }
    },
    
    resetStats() {
        if (confirm('Sei sicuro di voler resettare tutte le statistiche? Questa azione non può essere annullata.')) {
            this.userData = {
                stats: {
                    totalExercises: 0,
                    correctAnswers: 0,
                    lessonsCompleted: 0,
                    streakDays: 0,
                    lastVisit: new Date().toDateString()
                },
                progress: {
                    php: {
                        completedLessons: [],
                        completedExercises: [],
                        topicProgress: {}
                    }
                }
            };
            this.saveUserData();
            showToast('📊 Statistiche resettate!');
            loadStatsView();
        }
    }
};

// ========================================
// VIEW MANAGEMENT
// ========================================

function showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Show selected view
    const targetView = document.getElementById(viewName + 'View');
    if (targetView) {
        targetView.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNav = document.querySelector(`[data-view="${viewName}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }
    
    // Update back button
    const backBtn = document.getElementById('backBtn');
    if (viewName === 'home' || viewName === 'stats') {
        backBtn.style.display = 'none';
    } else {
        backBtn.style.display = 'flex';
    }
    
    AppState.currentView = viewName;
    
    // Load view-specific content
    if (viewName === 'stats') {
        loadStatsView();
    }
}

function loadTopicsView(language) {
    AppState.currentLanguage = language;
    const course = coursesData[language];
    
    if (!course) return;
    
    document.getElementById('topicsTitle').textContent = `Argomenti ${course.name}`;
    document.getElementById('topicsSubtitle').textContent = 'Seleziona un argomento per iniziare';
    
    const topicsList = document.getElementById('topicsList');
    topicsList.innerHTML = '';
    
    course.topics.forEach((topic, index) => {
        const isCompleted = checkTopicCompleted(language, topic);
        
        const topicItem = document.createElement('div');
        topicItem.className = 'topic-item';
        topicItem.innerHTML = `
            <div class="topic-info">
                <h3>${topic.title}</h3>
                <p>${topic.description}</p>
            </div>
            <div class="topic-badge">
                ${isCompleted ? '<span class="badge badge-completed">✓ Completato</span>' : ''}
                <span class="badge badge-${topic.type}">${topic.type === 'theory' ? '📖 Teoria' : '💻 Pratica'}</span>
            </div>
        `;
        
        topicItem.addEventListener('click', () => {
            if (topic.type === 'theory') {
                loadLesson(language, topic, 0);
            } else {
                loadExercises(language, topic);
            }
        });
        
        topicsList.appendChild(topicItem);
    });
    
    showView('topics');
}

function checkTopicCompleted(language, topic) {
    if (topic.lessons) {
        return topic.lessons.every(lesson => 
            AppState.userData.progress[language].completedLessons.includes(lesson.id)
        );
    }
    if (topic.exercises) {
        return topic.exercises.every(exercise => 
            AppState.userData.progress[language].completedExercises.includes(exercise.id)
        );
    }
    return false;
}

// ========================================
// LESSON MANAGEMENT
// ========================================

function loadLesson(language, topic, lessonIndex) {
    AppState.currentTopic = topic;
    AppState.currentLesson = lessonIndex;
    
    const lesson = topic.lessons[lessonIndex];
    
    document.getElementById('lessonTitle').textContent = lesson.title;
    document.getElementById('lessonType').textContent = lesson.type;
    document.getElementById('lessonContent').innerHTML = lesson.content;
    
    // Navigation buttons
    const prevBtn = document.getElementById('prevLessonBtn');
    const nextBtn = document.getElementById('nextLessonBtn');
    
    prevBtn.style.display = lessonIndex > 0 ? 'inline-flex' : 'none';
    nextBtn.style.display = lessonIndex < topic.lessons.length - 1 ? 'inline-flex' : 'none';
    
    prevBtn.onclick = () => loadLesson(language, topic, lessonIndex - 1);
    
    if (lessonIndex < topic.lessons.length - 1) {
        nextBtn.textContent = 'Successiva →';
        nextBtn.onclick = () => loadLesson(language, topic, lessonIndex + 1);
    }
    
    // Mark as completed when reaching the end
    if (lessonIndex === topic.lessons.length - 1) {
        AppState.markLessonCompleted(language, lesson.id);
    }
    
    showView('lesson');
}

// ========================================
// EXERCISE MANAGEMENT
// ========================================

function loadExercises(language, topic) {
    AppState.currentLanguage = language;
    AppState.currentTopic = topic;
    AppState.currentExerciseIndex = 0;
    
    loadExercise(0);
    showView('exercise');
}

function loadExercise(index) {
    const topic = AppState.currentTopic;
    const exercise = topic.exercises[index];
    
    document.getElementById('exerciseTitle').textContent = topic.title;
    document.getElementById('exerciseCounter').textContent = `${index + 1} di ${topic.exercises.length}`;
    
    const exerciseContent = document.getElementById('exerciseContent');
    const feedbackBox = document.getElementById('feedbackBox');
    feedbackBox.style.display = 'none';
    
    if (exercise.type === 'multiple-choice') {
        exerciseContent.innerHTML = renderMultipleChoice(exercise);
    } else if (exercise.type === 'code-completion') {
        exerciseContent.innerHTML = renderCodeCompletion(exercise);
    }
    
    // Reset buttons
    document.getElementById('checkAnswerBtn').style.display = 'block';
    document.getElementById('nextExerciseBtn').style.display = 'none';
    document.getElementById('finishExercisesBtn').style.display = 'none';
}

function renderMultipleChoice(exercise) {
    return `
        <div class="question">${exercise.question.replace(/\n/g, '<br>')}</div>
        <div class="options">
            ${exercise.options.map((option, i) => `
                <div class="option" data-index="${i}">
                    <div class="option-letter">${String.fromCharCode(65 + i)}</div>
                    <div class="option-text">${option}</div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderCodeCompletion(exercise) {
    return `
        <div class="question">${exercise.question}</div>
        <div class="code-editor">
            ${exercise.codeLines.map(line => `
                <div class="code-line">
                    <span class="line-number">${line.number}</span>
                    ${line.editable 
                        ? `<span class="code-text">${line.text.replace(line.blank, '<input type="text" class="code-input" data-answer="' + line.answer + '">')}</span>`
                        : `<span class="code-text">${line.text}</span>`
                    }
                </div>
            `).join('')}
        </div>
    `;
}

function checkAnswer() {
    const topic = AppState.currentTopic;
    const exercise = topic.exercises[AppState.currentExerciseIndex];
    const feedbackBox = document.getElementById('feedbackBox');
    
    let isCorrect = false;
    
    if (exercise.type === 'multiple-choice') {
        isCorrect = checkMultipleChoiceAnswer(exercise);
    } else if (exercise.type === 'code-completion') {
        isCorrect = checkCodeCompletionAnswer(exercise);
    }
    
    // Show feedback
    feedbackBox.className = 'feedback-box ' + (isCorrect ? 'correct' : 'incorrect');
    feedbackBox.innerHTML = `
        <div class="feedback-title">
            ${isCorrect ? '✅ Corretto!' : '❌ Non corretto'}
        </div>
        <div class="feedback-explanation">${exercise.explanation}</div>
    `;
    feedbackBox.style.display = 'block';
    
    // Update buttons
    document.getElementById('checkAnswerBtn').style.display = 'none';
    
    if (AppState.currentExerciseIndex < topic.exercises.length - 1) {
        document.getElementById('nextExerciseBtn').style.display = 'block';
    } else {
        document.getElementById('finishExercisesBtn').style.display = 'block';
    }
    
    // Save progress
    AppState.markExerciseCompleted(AppState.currentLanguage, exercise.id, isCorrect);
}

function checkMultipleChoiceAnswer(exercise) {
    const selected = document.querySelector('.option.selected');
    if (!selected) {
        showToast('⚠️ Seleziona una risposta!');
        return false;
    }
    
    const selectedIndex = parseInt(selected.dataset.index);
    const isCorrect = selectedIndex === exercise.correctAnswer;
    
    // Disable all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.add('disabled');
        const index = parseInt(opt.dataset.index);
        if (index === exercise.correctAnswer) {
            opt.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            opt.classList.add('incorrect');
        }
    });
    
    return isCorrect;
}

function checkCodeCompletionAnswer(exercise) {
    const inputs = document.querySelectorAll('.code-input');
    let allCorrect = true;
    
    inputs.forEach(input => {
        const userAnswer = input.value.trim();
        const correctAnswer = input.dataset.answer;
        const isCorrect = userAnswer === correctAnswer;
        
        if (isCorrect) {
            input.classList.add('correct');
        } else {
            input.classList.add('incorrect');
            allCorrect = false;
        }
        
        input.disabled = true;
    });
    
    return allCorrect;
}

function nextExercise() {
    AppState.currentExerciseIndex++;
    loadExercise(AppState.currentExerciseIndex);
}

function finishExercises() {
    showToast('🎉 Esercizi completati!');
    showView('topics');
}

// ========================================
// STATS VIEW
// ========================================

function loadStatsView() {
    const stats = AppState.userData.stats;
    
    document.getElementById('totalExercises').textContent = stats.totalExercises;
    document.getElementById('correctAnswers').textContent = stats.correctAnswers;
    document.getElementById('lessonsCompleted').textContent = stats.lessonsCompleted;
    document.getElementById('streakDays').textContent = stats.streakDays;
    
    // Language stats
    const languageStats = document.getElementById('languageStats');
    languageStats.innerHTML = '';
    
    Object.keys(AppState.userData.progress).forEach(lang => {
        const langData = AppState.userData.progress[lang];
        const course = coursesData[lang];
        
        let totalItems = 0;
        let completedItems = 0;
        
        course.topics.forEach(topic => {
            if (topic.lessons) {
                totalItems += topic.lessons.length;
                completedItems += topic.lessons.filter(l => 
                    langData.completedLessons.includes(l.id)
                ).length;
            }
            if (topic.exercises) {
                totalItems += topic.exercises.length;
                completedItems += topic.exercises.filter(e => 
                    langData.completedExercises.includes(e.id)
                ).length;
            }
        });
        
        const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
        
        const statDiv = document.createElement('div');
        statDiv.className = 'language-stat';
        statDiv.innerHTML = `
            <div class="language-stat-header">
                <span class="language-stat-name">${course.icon} ${course.name}</span>
                <span class="language-stat-progress">${percentage}%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${percentage}%"></div>
            </div>
        `;
        
        languageStats.appendChild(statDiv);
    });
}

// ========================================
// UI HELPERS
// ========================================

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// EVENT LISTENERS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize app state
    AppState.init();
    
    // Language cards
    document.querySelectorAll('.language-card:not(.disabled)').forEach(card => {
        card.addEventListener('click', () => {
            const language = card.dataset.lang;
            loadTopicsView(language);
        });
    });
    
    // Bottom navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const view = item.dataset.view;
            if (view === 'topics' && !AppState.currentLanguage) {
                AppState.currentLanguage = 'php';
            }
            if (view === 'topics') {
                loadTopicsView(AppState.currentLanguage);
            } else {
                showView(view);
            }
        });
    });
    
    // Back button
    document.getElementById('backBtn').addEventListener('click', () => {
        if (AppState.currentView === 'lesson' || AppState.currentView === 'exercise') {
            loadTopicsView(AppState.currentLanguage);
        } else if (AppState.currentView === 'topics') {
            showView('home');
        }
    });
    
    // Stats button
    document.getElementById('statsBtn').addEventListener('click', () => {
        showView('stats');
    });
    
    // Exercise buttons
    document.getElementById('checkAnswerBtn').addEventListener('click', checkAnswer);
    document.getElementById('nextExerciseBtn').addEventListener('click', nextExercise);
    document.getElementById('finishExercisesBtn').addEventListener('click', finishExercises);
    
    // Reset stats
    document.getElementById('resetStatsBtn').addEventListener('click', () => {
        AppState.resetStats();
    });
    
    // Multiple choice option selection
    document.addEventListener('click', (e) => {
        const option = e.target.closest('.option');
        if (option && !option.classList.contains('disabled')) {
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            option.classList.add('selected');
        }
    });
    
    // PWA Install prompt
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        const installPrompt = document.getElementById('installPrompt');
        const hasSeenPrompt = localStorage.getItem('install_prompt_seen');
        
        if (!hasSeenPrompt) {
            setTimeout(() => {
                installPrompt.style.display = 'block';
            }, 3000);
        }
    });
    
    document.getElementById('installBtn').addEventListener('click', async () => {
        const installPrompt = document.getElementById('installPrompt');
        installPrompt.style.display = 'none';
        
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            
            if (outcome === 'accepted') {
                showToast('📱 App installata con successo!');
            }
            
            deferredPrompt = null;
        }
        
        localStorage.setItem('install_prompt_seen', 'true');
    });
    
    document.getElementById('dismissInstallBtn').addEventListener('click', () => {
        document.getElementById('installPrompt').style.display = 'none';
        localStorage.setItem('install_prompt_seen', 'true');
    });
});
