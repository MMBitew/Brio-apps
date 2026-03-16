/* ============================================
   BRIO APPS - HOME VIEW
   Main dashboard with 4 skill areas and settings
   ============================================ */

const HomeView = {
    // Render the home view
    render() {
        const container = document.getElementById('mainContent');
        
        container.innerHTML = `
            <div id="homeView" class="view active">
                <div class="welcome-banner">
                    <h2>👋 Welcome back!</h2>
                    <p>Ready to level up your skills today?</p>
                    
                    <div class="stats-row">
                        <div class="stat-badge">
                            <div class="stat-value" id="homeStreak">0</div>
                            <div class="stat-label">🔥 Day Streak</div>
                        </div>
                        <div class="stat-badge">
                            <div class="stat-value" id="homeXP">0</div>
                            <div class="stat-label">⭐ XP</div>
                        </div>
                        <div class="stat-badge">
                            <div class="stat-value" id="homeLevel">1</div>
                            <div class="stat-label">🏆 Level</div>
                        </div>
                        <div class="stat-badge">
                            <div class="stat-value" id="homeBadges">0</div>
                            <div class="stat-label">🎖️ Badges</div>
                        </div>
                    </div>
                </div>
                
                <div class="cards-grid">
                    ${this.renderSkillCards()}
                </div>
            </div>
        `;
        
        this.attachEventListeners();
    },
    
    // Render skill area cards
    renderSkillCards() {
        return `
            <div class="interactive-card" data-action="navigateToAcademic">
                <span class="card-icon">📚</span>
                <h3 class="card-title">Academic Skills</h3>
                <p class="card-description">Master essential skills for college and beyond</p>
                <span class="card-action">Explore 7 topics →</span>
            </div>
            
            <div class="interactive-card locked">
                <span class="card-icon">🏠</span>
                <h3 class="card-title">Life Skills</h3>
                <p class="card-description">Build independence and daily living skills</p>
                <span class="locked-badge">🔒 Coming Soon</span>
            </div>
            
            <div class="interactive-card locked">
                <span class="card-icon">👥</span>
                <h3 class="card-title">Social Skills</h3>
                <p class="card-description">Develop confidence in social situations</p>
                <span class="locked-badge">🔒 Coming Soon</span>
            </div>
            
            <div class="interactive-card locked">
                <span class="card-icon">💰</span>
                <h3 class="card-title">Financial Skills</h3>
                <p class="card-description">Learn money management and budgeting</p>
                <span class="locked-badge">🔒 Coming Soon</span>
            </div>
            
            <div class="interactive-card" data-action="openSettings">
                <span class="card-icon">⚙️</span>
                <h3 class="card-title">Settings</h3>
                <p class="card-description">Customize your learning experience</p>
                <span class="card-action">Open settings →</span>
            </div>
        `;
    },
    
    // Attach event listeners
    attachEventListeners() {
        document.querySelectorAll('.interactive-card[data-action]').forEach(card => {
            card.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                
                if (action === 'navigateToAcademic') {
                    Navigation.toAcademic();
                    AcademicView.render();
                } else if (action === 'openSettings') {
                    this.openSettingsModal();
                }
            });
        });
    },
    
    // Open settings modal
    openSettingsModal() {
        const modalContainer = document.getElementById('modalContainer');
        
        modalContainer.innerHTML = `
            <div class="modal-overlay" id="settingsModal">
                <div class="modal-content">
                    <button class="modal-close" onclick="Modal.close('settingsModal')">×</button>
                    <div class="modal-header">
                        <h2>⚙️ Settings</h2>
                    </div>
                    <div class="modal-body">
                        ${this.renderSettingsContent()}
                    </div>
                </div>
            </div>
        `;
        
        Modal.init(); // Re-initialize modal listeners
        Modal.open('settingsModal');
        this.attachSettingsListeners();
    },
    
    // Render settings content
    renderSettingsContent() {
        return `
            <div class="settings-grid">
                <!-- Color Theme -->
                <div class="setting-card">
                    <h3>🎨 Color Theme</h3>
                    <p style="font-size: 0.9rem; color: #718096; margin-bottom: 1rem;">Choose your favorite vibe</p>
                    
                    <div class="theme-selector">
                        <div class="theme-option theme-power selected" data-theme="power">
                            <div class="theme-preview"></div>
                            <div class="theme-name">🔋 Power Mode</div>
                        </div>
                        <div class="theme-option theme-chill" data-theme="chill">
                            <div class="theme-preview"></div>
                            <div class="theme-name">🌅 Chill Vibes</div>
                        </div>
                        <div class="theme-option theme-focus" data-theme="focus">
                            <div class="theme-preview"></div>
                            <div class="theme-name">🎯 Focus Zone</div>
                        </div>
                        <div class="theme-option theme-party" data-theme="party">
                            <div class="theme-preview"></div>
                            <div class="theme-name">🎉 Party Time</div>
                        </div>
                    </div>
                </div>
                
                <!-- Voice Coach -->
                <div class="setting-card">
                    <h3>🎤 Coach Voice</h3>
                    <p style="font-size: 0.9rem; color: #718096; margin-bottom: 1rem;">Pick your favorite coach</p>
                    
                    <div class="voice-grid">
                        ${this.renderVoiceOptions()}
                    </div>
                </div>
                
                <!-- Learning Preferences -->
                <div class="setting-card">
                    <h3>⚙️ Learning Preferences</h3>
                    
                    <label style="display: block; font-weight: 600; margin: 1rem 0 0.5rem;">Starting Difficulty</label>
                    <select class="form-control" id="difficultySelect" onchange="Settings.updateDifficulty()">
                        <option value="easy">Easy - I'm just starting</option>
                        <option value="medium" selected>Medium - I have some experience</option>
                        <option value="hard">Hard - Challenge me!</option>
                        <option value="adaptive">Adaptive - Adjust to my level</option>
                    </select>
                    
                    <label class="checkbox-label">
                        <input type="checkbox" id="enableHints" checked>
                        <span>Show helpful hints</span>
                    </label>
                    
                    <label class="checkbox-label">
                        <input type="checkbox" id="enableSound" checked>
                        <span>Enable sound effects</span>
                    </label>
                    
                    <label class="checkbox-label">
                        <input type="checkbox" id="enableAudio" checked>
                        <span>Enable text-to-speech</span>
                    </label>
                </div>
            </div>
        `;
    },
    
    // Render voice options
    renderVoiceOptions() {
        const voices = [
            { name: 'maya', display: 'Maya', description: 'Wise & encouraging' },
            { name: 'alex', display: 'Alex', description: 'Energetic & fun' },
            { name: 'jordan', display: 'Jordan', description: 'Analytical & clear' },
            { name: 'sam', display: 'Sam', description: 'Casual & supportive' },
            { name: 'riley', display: 'Riley', description: 'Curious & adventurous' },
            { name: 'casey', display: 'Casey', description: 'Tactical & focused' },
            { name: 'taylor', display: 'Taylor', description: 'Calm & insightful' },
            { name: 'morgan', display: 'Morgan', description: 'Practical & helpful' }
        ];
        
        return voices.map(voice => `
            <div class="voice-option ${voice.name === 'maya' ? 'selected' : ''}" data-voice="${voice.name}">
                <div class="voice-name">${voice.display}</div>
                <div class="voice-description">${voice.description}</div>
            </div>
        `).join('');
    },
    
    // Attach settings event listeners
    attachSettingsListeners() {
        // Theme selection
        document.querySelectorAll('.theme-option[data-theme]').forEach(option => {
            option.addEventListener('click', (e) => {
                const theme = e.currentTarget.dataset.theme;
                Settings.changeTheme(theme);
            });
        });
        
        // Voice selection
        document.querySelectorAll('.voice-option[data-voice]').forEach(option => {
            option.addEventListener('click', (e) => {
                const voice = e.currentTarget.dataset.voice;
                Settings.selectVoice(voice);
            });
        });
        
        Settings.loadSettingsUI();
    },
    
    // Initialize home view
    init() {
        this.render();
        Gamification.updateAllStats();
        console.log('✅ Home view initialized');
    }
};
