/* ============================================
   BRIO APPS - MODAL SYSTEM
   Manage modal overlays and content
   ============================================ */

const Modal = {
    // Open a modal
    open(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            AppState.set('currentModal', modalId);
            
            if (AppState.get('enableSound')) {
                Audio.playSound('open');
            }
        }
    },
    
    // Close a modal
    close(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            AppState.set('currentModal', null);
            
            if (AppState.get('enableSound')) {
                Audio.playSound('close');
            }
        }
    },
    
    // Close current modal
    closeCurrent() {
        const currentModal = AppState.get('currentModal');
        if (currentModal) {
            this.close(currentModal);
        }
    },
    
    // Set up modal click-outside-to-close
    setupClickOutside() {
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.close(overlay.id);
                }
            });
        });
    },
    
    // Initialize modal system
    init() {
        this.setupClickOutside();
        console.log('✅ Modal system initialized');
    }
};
