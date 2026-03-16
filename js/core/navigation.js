/* ============================================
   BRIO APPS - NAVIGATION
   View switching and routing logic
   ============================================ */

const Navigation = {
    // Navigate to home view
    toHome() {
        this.hideAllViews();
        this.showView('homeView');
        this.updateHeader('🌟 Brio Apps', 'Fun Skills Training for Teens', false);
        AppState.set('currentView', 'home');
    },
    
    // Navigate to academic skills view
    toAcademic() {
        this.hideAllViews();
        this.showView('academicView');
        this.updateHeader('📚 Academic Skills', 'Choose a skill area to start', true);
        AppState.set('currentView', 'academic');
    },
    
    // Navigate to note taking app
    toNoteTaking() {
        this.hideAllViews();
        this.showView('noteTakingView');
        this.updateHeader('✍️ Note Taking', 'Interactive 5-Card Learning', true);
        AppState.set('currentView', 'noteTaking');
    },
    
    // Hide all views
    hideAllViews() {
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
    },
    
    // Show a specific view
    showView(viewId) {
        const view = document.getElementById(viewId);
        if (view) {
            view.classList.add('active');
        }
    },
    
    // Update header content
    updateHeader(title, subtitle, showBack) {
        const headerContent = document.getElementById('headerContent');
        if (headerContent) {
            headerContent.innerHTML = `
                <h1>${title}</h1>
                <p>${subtitle}</p>
            `;
        }
        
        const backButton = document.getElementById('backButton');
        if (backButton) {
            if (showBack) {
                backButton.classList.add('visible');
            } else {
                backButton.classList.remove('visible');
            }
        }
    },
    
    // Handle back button
    handleBack() {
        const currentView = AppState.get('currentView');
        
        if (currentView === 'academic') {
            this.toHome();
        } else if (currentView === 'noteTaking') {
            this.toAcademic();
        }
    },
    
    // Initialize navigation
    init() {
        // Set up back button
        const backButton = document.getElementById('backButton');
        if (backButton) {
            backButton.addEventListener('click', () => this.handleBack());
        }
        
        console.log('✅ Navigation initialized');
    }
};
