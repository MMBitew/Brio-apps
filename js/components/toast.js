/* ============================================
   BRIO APPS - TOAST NOTIFICATIONS
   Show temporary feedback messages
   ============================================ */

const Toast = {
    // Show a toast notification
    show(message, type = 'success') {
        const toast = document.getElementById('feedbackToast');
        const icon = document.getElementById('toastIcon');
        const msg = document.getElementById('toastMessage');
        
        if (!toast || !icon || !msg) return;
        
        // Set content and style
        toast.className = `feedback-toast ${type}`;
        icon.textContent = type === 'success' ? '✅' : '❌';
        msg.textContent = message;
        
        // Show toast
        toast.classList.add('active');
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    },
    
    // Show success message
    success(message) {
        this.show(message, 'success');
    },
    
    // Show error message
    error(message) {
        this.show(message, 'error');
    }
};
