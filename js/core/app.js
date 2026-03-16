/* ============================================
   BRIO APPS - MAIN APP CONTROLLER
   Initializes all modules and starts the app
   ============================================ */

// Main App Object
const BrioApp = {
    // Initialize the application
    init() {
        console.log('🌟 Brio Apps Starting...');
        
        // Initialize core modules
        AppState.init();
        Navigation.init();
        Settings.init();
        
        // Initialize views
        HomeView.init();
        AcademicView.init();
        
        // Update all stats
        Gamification.updateAllStats();
        
        console.log('✅ Brio Apps Ready!');
        console.log('📊 Current State:', AppState.get());
    }
};

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    BrioApp.init();
});

// Expose global functions for HTML onclick handlers
window.navigateToHome = () => Navigation.toHome();
window.navigateToAcademic = () => {
    Navigation.toAcademic();
    AcademicView.render();
};
window.launchNoteTaking = () => {
    Navigation.toNoteTaking();
    NoteTakingView.render();
};

// Debug helpers (remove in production)
window.resetApp = () => AppState.reset();
window.addXP = (amount) => Gamification.awardXP(amount, 'Debug XP');
