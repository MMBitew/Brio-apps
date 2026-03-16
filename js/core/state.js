/* ============================================
   BRIO APPS - STATE MANAGEMENT
   Centralized app state and localStorage persistence
   ============================================ */

const AppState = {
    // Current state
    state: {
        currentView: 'home',
        currentModal: null,
        theme: 'power',
        voice: 'maya',
        difficulty: 'medium',
        enableHints: true,
        enableSound: true,
        enableAudio: true,
        userProgress: {
            streak: 0,
            xp: 0,
            level: 1,
            badges: 0,
            practiceCount: 0,
            skillsCompleted: []
        }
    },
    
    // Initialize state from localStorage
    init() {
        this.load();
        console.log('✅ State initialized:', this.state);
    },
    
    // Load state from localStorage
    load() {
        const saved = localStorage.getItem('brioAppsState');
        if (saved) {
            try {
                const parsedState = JSON.parse(saved);
                this.state = { ...this.state, ...parsedState };
                console.log('📂 State loaded from localStorage');
            } catch (error) {
                console.error('❌ Error loading state:', error);
            }
        }
    },
    
    // Save state to localStorage
    save() {
        try {
            localStorage.setItem('brioAppsState', JSON.stringify(this.state));
            console.log('💾 State saved to localStorage');
        } catch (error) {
            console.error('❌ Error saving state:', error);
        }
    },
    
    // Get current state
    get(key) {
        if (key) {
            return this.state[key];
        }
        return this.state;
    },
    
    // Update state and save
    set(key, value) {
        if (typeof key === 'object') {
            // Merge object
            this.state = { ...this.state, ...key };
        } else {
            // Set single value
            this.state[key] = value;
        }
        this.save();
    },
    
    // Update user progress
    updateProgress(updates) {
        this.state.userProgress = { ...this.state.userProgress, ...updates };
        this.save();
    },
    
    // Add XP and check for level up
    addXP(amount) {
        this.state.userProgress.xp += amount;
        
        // Check for level up
        const xpForNextLevel = this.state.userProgress.level * 100;
        if (this.state.userProgress.xp >= xpForNextLevel) {
            this.state.userProgress.level += 1;
            this.save();
            return true; // Level up occurred
        }
        
        this.save();
        return false; // No level up
    },
    
    // Increment practice count
    incrementPractice() {
        this.state.userProgress.practiceCount += 1;
        this.save();
    },
    
    // Update streak
    updateStreak() {
        // In production, this would check if practice happened today
        // For now, just increment
        this.state.userProgress.streak += 1;
        this.save();
    },
    
    // Reset state (for testing/debugging)
    reset() {
        if (confirm('Are you sure you want to reset all progress?')) {
            localStorage.removeItem('brioAppsState');
            location.reload();
        }
    }
};
