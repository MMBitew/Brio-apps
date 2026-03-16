/* ============================================
   BRIO APPS - AUDIO SYSTEM
   Text-to-speech and sound effects
   ============================================ */

const Audio = {
    // Speak text aloud using Web Speech API
    speak(text) {
        if (!AppState.get('enableAudio')) {
            Toast.error('Text-to-speech is disabled in settings');
            return;
        }
        
        if ('speechSynthesis' in window) {
            // Cancel any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            utterance.pitch = 1;
            utterance.volume = 1;
            
            window.speechSynthesis.speak(utterance);
            Toast.success('🔊 Reading aloud...');
        } else {
            Toast.error('Text-to-speech not supported in your browser');
        }
    },
    
    // Speak content from an element
    speakElement(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            const text = element.innerText || element.textContent;
            this.speak(text);
        }
    },
    
    // Play a sound effect using Web Audio API
    playSound(type) {
        if (!AppState.get('enableSound')) return;
        
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            switch(type) {
                case 'success':
                    oscillator.frequency.value = 800;
                    gainNode.gain.value = 0.1;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.1);
                    break;
                    
                case 'levelup':
                    oscillator.frequency.value = 1000;
                    gainNode.gain.value = 0.15;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.3);
                    break;
                    
                case 'open':
                case 'close':
                    oscillator.frequency.value = 600;
                    gainNode.gain.value = 0.05;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.05);
                    break;
                    
                default:
                    oscillator.frequency.value = 700;
                    gainNode.gain.value = 0.08;
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.08);
            }
        } catch (error) {
            console.error('Error playing sound:', error);
        }
    },
    
    // Stop all speech
    stopSpeaking() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }
};
