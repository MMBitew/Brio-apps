/* ============================================
   BRIO APPS - SETTINGS
   Theme, voice, and preference management
   ============================================ */

const Settings = {
    // Change theme
    changeTheme(themeName) {
        // Remove all theme classes
        const container = document.getElementById('appContainer');
        container.classList.remove('theme-power', 'theme-chill', 'theme-focus', 'theme-party');
        
        // Add new theme
        container.classList.add('theme-' + themeName);
        
        // Update selected state in UI
        document.querySelectorAll('.theme-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        const selectedOption = document.querySelector(`.theme-option.theme-${themeName}`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }
        
        // Save to state
        AppState.set('theme', themeName);
        Toast.success('🎨 Theme changed!');
    },
    
    // Apply saved theme on load
    applyTheme() {
        const theme = AppState.get('theme');
        const container = document.getElementById('appContainer');
        container.classList.add('theme-' + theme);
    },
    
    // Select voice coach
    selectVoice(voiceName) {
        // Update selected state in UI
        document.querySelectorAll('.voice-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Find and select the clicked option
        const clickedOption = event.target.closest('.voice-option');
        if (clickedOption) {
            clickedOption.classList.add('selected');
        }
        
        // Save to state
        AppState.set('voice', voiceName);
        
        const displayName = voiceName.charAt(0).toUpperCase() + voiceName.slice(1);
        Toast.success(`🎤 Coach ${displayName} selected!`);
    },
    
    // Update difficulty setting
    updateDifficulty() {
        const select = document.getElementById('difficultySelect');
        if (select) {
            AppState.set('difficulty', select.value);
            Toast.success('Difficulty setting updated!');
        }
    },
    
    // Toggle a boolean setting
    toggleSetting(settingName) {
        const currentValue = AppState.get(settingName);
        AppState.set(settingName, !currentValue);
    },
    
    // Load all settings into UI
    loadSettingsUI() {
        // Load difficulty
        const difficultySelect = document.getElementById('difficultySelect');
        if (difficultySelect) {
            difficultySelect.value = AppState.get('difficulty');
        }
        
        // Load checkboxes
        const enableHints = document.getElementById('enableHints');
        if (enableHints) {
            enableHints.checked = AppState.get('enableHints');
        }
        
        const enableSound = document.getElementById('enableSound');
        if (enableSound) {
            enableSound.checked = AppState.get('enableSound');
        }
        
        const enableAudio = document.getElementById('enableAudio');
        if (enableAudio) {
            enableAudio.checked = AppState.get('enableAudio');
        }
    },
    
    // Initialize settings
    init() {
        this.applyTheme();
        this.loadSettingsUI();
        console.log('✅ Settings initialized');
    }
};
