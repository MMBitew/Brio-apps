/* ============================================
   BRIO APPS - GAMIFICATION
   XP system, levels, streaks, achievements
   ============================================ */

const Gamification = {
    // Update all stat displays
    updateAllStats() {
        const progress = AppState.get('userProgress');
        
        // Home view stats
        this.updateElement('homeStreak', progress.streak);
        this.updateElement('homeXP', progress.xp);
        this.updateElement('homeLevel', progress.level);
        this.updateElement('homeBadges', progress.badges);
        
        // Note taking view stats
        this.updateElement('noteLevel', progress.level);
        this.updateElement('noteXP', progress.xp);
        this.updateElement('noteStreak', progress.streak);
        
        // Update progress bar
        this.updateProgressBar();
    },
    
    // Update a single element's text content
    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    },
    
    // Update progress bar
    updateProgressBar() {
        const progress = AppState.get('userProgress');
        const xpForNextLevel = progress.level * 100;
        const currentXP = progress.xp % 100;
        const percentage = (currentXP / xpForNextLevel) * 100;
        
        const progressBar = document.getElementById('noteProgress');
        if (progressBar) {
            progressBar.style.width = percentage + '%';
        }
        
        const progressText = document.getElementById('progressText');
        if (progressText) {
            progressText.textContent = `${currentXP} / ${xpForNextLevel} XP to Level ${progress.level + 1}`;
        }
    },
    
    // Award XP for completing an action
    awardXP(amount, reason) {
        const leveledUp = AppState.addXP(amount);
        
        // Show toast notification
        if (leveledUp) {
            const newLevel = AppState.get('userProgress').level;
            Toast.show(`🎉 Level Up! You're now Level ${newLevel}!`, 'success');
            
            if (AppState.get('enableSound')) {
                Audio.playSound('levelup');
            }
        } else {
            Toast.show(`+${amount} XP! ${reason}`, 'success');
            
            if (AppState.get('enableSound')) {
                Audio.playSound('success');
            }
        }
        
        // Update all displays
        this.updateAllStats();
    },
    
    // Award a badge
    awardBadge(badgeName) {
        const progress = AppState.get('userProgress');
        
        if (!progress.skillsCompleted.includes(badgeName)) {
            progress.skillsCompleted.push(badgeName);
            progress.badges += 1;
            AppState.updateProgress(progress);
            
            Toast.show(`🎖️ Badge Earned: ${badgeName}!`, 'success');
            this.updateAllStats();
        }
    },
    
    // Get dynamic difficulty based on practice count
    getDynamicDifficulty() {
        const practiceCount = AppState.get('userProgress').practiceCount;
        
        if (practiceCount < 5) return 'easy';
        if (practiceCount < 15) return 'medium';
        return 'hard';
    },
    
    // Update difficulty display
    updateDifficultyDisplay(difficulty) {
        const difficultyText = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
        
        const currentDifficulty = document.getElementById('currentDifficulty');
        if (currentDifficulty) {
            currentDifficulty.className = `difficulty-indicator ${difficulty}`;
            currentDifficulty.textContent = `📊 Current: ${difficultyText}`;
        }
        
        const modalDifficulty = document.getElementById('modalDifficulty');
        if (modalDifficulty) {
            modalDifficulty.className = `difficulty-indicator ${difficulty}`;
            modalDifficulty.textContent = `📊 Difficulty: ${difficultyText}`;
        }
    }
};
