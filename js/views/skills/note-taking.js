/* ============================================
   BRIO APPS - NOTE TAKING SKILL
   5-card interactive note-taking training system
   ============================================ */

const NoteTakingView = {
    // Practice passages data
    passages: {
        easy: [
            "The water cycle describes how water moves on Earth. Water evaporates from oceans and lakes when the sun heats it. The water vapor rises and cools, forming clouds. When clouds get heavy, precipitation falls as rain or snow.",
            "Plants need sunlight, water, and air to grow. The green parts use sunlight to make food. This is called photosynthesis. Plants take in carbon dioxide and release oxygen."
        ],
        medium: [
            "Ecosystems are communities of living organisms interacting with their environment. Producers like plants create energy from sunlight. Consumers eat other organisms for energy.",
            "The scientific method is a process to investigate questions. First, make observations. Then form a hypothesis. Design an experiment to test it."
        ],
        hard: [
            "Cellular respiration is the metabolic process by which organisms convert biochemical energy from nutrients into ATP. This occurs in three stages: glycolysis, Krebs cycle, and oxidative phosphorylation."
        ]
    },
    
    // Render main view
    render() {
        const container = document.getElementById('mainContent');
        const progress = AppState.get('userProgress');
        
        container.innerHTML = `
            <div id="noteTakingView" class="view active">
                <div class="welcome-banner">
                    <h2>✍️ Note Taking Strategies</h2>
                    <p>Interactive 5-card learning system</p>
                    
                    <div class="stats-row">
                        <div class="stat-badge"><span class="level-badge">Level <span id="noteLevel">${progress.level}</span></span></div>
                        <div class="stat-badge"><span class="xp-badge"><span id="noteXP">${progress.xp}</span> XP</span></div>
                        <div class="stat-badge"><span class="streak-badge">🔥 <span id="noteStreak">${progress.streak}</span> days</span></div>
                    </div>
                    
                    <div class="progress-bar-container">
                        <div class="progress-bar" id="noteProgress"></div>
                    </div>
                    <p style="font-size:0.9rem;opacity:0.9;margin-top:0.5rem;">
                        <span id="progressText">0 / 100 XP to Level 2</span>
                    </p>
                </div>
                
                <div class="cards-grid">
                    <div class="interactive-card" data-modal="introModal"><span class="card-icon">📖</span><h3 class="card-title">Introduction</h3><p class="card-description">Learn what note-taking is</p><span class="card-action">Read & listen →</span></div>
                    <div class="interactive-card" data-modal="whyModal"><span class="card-icon">💡</span><h3 class="card-title">Why It Matters</h3><p class="card-description">Discover the benefits</p><span class="card-action">Explore →</span></div>
                    <div class="interactive-card" data-modal="howModal"><span class="card-icon">🛠️</span><h3 class="card-title">How To Do It</h3><p class="card-description">Step-by-step guide</p><span class="card-action">Learn →</span></div>
                    <div class="interactive-card" data-modal="exampleModal"><span class="card-icon">✨</span><h3 class="card-title">Examples</h3><p class="card-description">See real examples</p><span class="card-action">View →</span></div>
                    <div class="interactive-card" data-modal="practiceModal"><span class="card-icon">🎯</span><h3 class="card-title">Practice</h3><p class="card-description">Try it yourself</p><span class="difficulty-indicator easy" id="currentDifficulty">📊 Easy</span><br><span class="card-action">Start →</span></div>
                </div>
            </div>
        `;
        
        this.renderModals();
        this.attachEventListeners();
        Gamification.updateAllStats();
    },
    
    // Render all modals
    renderModals() {
        const modalContainer = document.getElementById('modalContainer');
        modalContainer.innerHTML = `
            <div class="modal-overlay" id="introModal"><div class="modal-content"><button class="modal-close" onclick="Modal.close('introModal')">×</button><div class="modal-header"><h2>📖 Introduction</h2></div><div class="modal-body" id="introContent"><p>Note-taking helps you remember information and organize thoughts.</p><h3>What You'll Learn</h3><ul><li>Different methods (Cornell, Mind Maps)</li><li>When to use each</li><li>How to take better notes</li></ul><button class="audio-button" onclick="Audio.speakElement('introContent')">🔊 Read Aloud</button></div></div></div>
            
            <div class="modal-overlay" id="whyModal"><div class="modal-content"><button class="modal-close" onclick="Modal.close('whyModal')">×</button><div class="modal-header"><h2>💡 Why It Matters</h2></div><div class="modal-body" id="whyContent"><h3>Benefits</h3><ul><li><strong>Better Memory</strong></li><li><strong>Stay Organized</strong></li><li><strong>Study Easier</strong></li><li><strong>Build Confidence</strong></li></ul><button class="audio-button" onclick="Audio.speakElement('whyContent')">🔊 Read Aloud</button></div></div></div>
            
            <div class="modal-overlay" id="howModal"><div class="modal-content"><button class="modal-close" onclick="Modal.close('howModal')">×</button><div class="modal-header"><h2>🛠️ How To Do It</h2></div><div class="modal-body" id="howContent"><h3>Steps</h3><h4>1. Prepare</h4><ul><li>Get materials ready</li><li>Write date and topic</li></ul><h4>2. Listen</h4><ul><li>Identify main ideas</li><li>Watch for clues</li></ul><h4>3. Write</h4><ul><li>Use your own words</li><li>Use abbreviations</li></ul><h4>4. Review</h4><ul><li>Read within 24 hours</li><li>Fill in gaps</li></ul><button class="audio-button" onclick="Audio.speakElement('howContent')">🔊 Read Aloud</button></div></div></div>
            
            <div class="modal-overlay" id="exampleModal"><div class="modal-content"><button class="modal-close" onclick="Modal.close('exampleModal')">×</button><div class="modal-header"><h2>✨ Examples</h2></div><div class="modal-body" id="exampleContent"><h3>Cornell Method</h3><div class="practice-area"><p><strong>Notes:</strong> Photosynthesis = plants make food<br>- Needs: CO2, water, light<br>- Makes: glucose + oxygen</p><p style="margin-top:1rem"><strong>Summary:</strong> Plants use photosynthesis to make food</p></div><button class="audio-button" onclick="Audio.speakElement('exampleContent')">🔊 Read Aloud</button></div></div></div>
            
            <div class="modal-overlay" id="practiceModal"><div class="modal-content"><button class="modal-close" onclick="Modal.close('practiceModal')">×</button><div class="modal-header"><h2>🎯 Practice</h2><span class="difficulty-indicator easy" id="modalDifficulty">📊 Easy</span></div><div class="modal-body"><div class="practice-area"><h3>📖 Read This</h3><p id="practicePassage">${this.passages.easy[0]}</p><button class="audio-button" onclick="NoteTakingView.speakPassage()">🔊 Read Aloud</button></div><div class="practice-area" style="margin-top:1.5rem"><h3>✍️ Your Notes</h3><textarea class="practice-input" id="practiceInput" placeholder="Start taking notes..."></textarea><div class="button-group"><button class="btn btn-primary" onclick="NoteTakingView.submitPractice()">✅ Submit</button><button class="btn btn-secondary" onclick="NoteTakingView.getHint()">💡 Hint</button><button class="btn btn-secondary" onclick="NoteTakingView.newPassage()">🔄 New</button></div><div id="practiceFeedback"></div></div></div></div></div>
        `;
    },
    
    // Practice methods
    newPassage() {
        const difficulty = AppState.get('difficulty') === 'adaptive' ? 
            Gamification.getDynamicDifficulty() : AppState.get('difficulty');
        
        const passageArray = this.passages[difficulty];
        const randomPassage = passageArray[Math.floor(Math.random() * passageArray.length)];
        
        document.getElementById('practicePassage').textContent = randomPassage;
        document.getElementById('practiceInput').value = '';
        document.getElementById('practiceFeedback').innerHTML = '';
        
        Gamification.updateDifficultyDisplay(difficulty);
        Toast.success('📝 New passage!');
    },
    
    speakPassage() {
        const passage = document.getElementById('practicePassage').textContent;
        Audio.speak(passage);
    },
    
    submitPractice() {
        const notes = document.getElementById('practiceInput').value.trim();
        
        if (!notes) {
            Toast.error('Write some notes first!');
            return;
        }
        
        Gamification.awardXP(25, 'Great notes!');
        AppState.incrementPractice();
        AppState.updateStreak();
        
        const feedbacks = ['🌟 Excellent!', '👏 Great job!', '💪 Nice work!', '✨ Fantastic!', '🎯 Well done!'];
        const randomFeedback = feedbacks[Math.floor(Math.random() * feedbacks.length)];
        
        document.getElementById('practiceFeedback').innerHTML = `
            <div style="margin-top:1rem;padding:1rem;background:rgba(72,187,120,0.1);border-radius:8px;border-left:4px solid var(--success-color)">
                <p style="font-weight:600;margin-bottom:0.5rem">${randomFeedback}</p>
                <p style="font-size:0.9rem">+25 XP earned!</p>
            </div>
        `;
        
        Gamification.updateAllStats();
    },
    
    getHint() {
        if (!AppState.get('enableHints')) {
            Toast.error('Hints disabled');
            return;
        }
        
        const hints = ['💡 Identify main topic first', '💡 Use bullet points', '💡 Focus on main ideas', '💡 Use abbreviations'];
        Toast.success(hints[Math.floor(Math.random() * hints.length)]);
    },
    
    // Event listeners
    attachEventListeners() {
        document.querySelectorAll('.interactive-card[data-modal]').forEach(card => {
            card.addEventListener('click', (e) => {
                Modal.open(e.currentTarget.dataset.modal);
            });
        });
        
        Modal.init();
    }
};
