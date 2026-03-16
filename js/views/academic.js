/* ============================================
   BRIO APPS - ACADEMIC VIEW
   Academic skills hub with 7 sub-topics
   ============================================ */

const AcademicView = {
    // Render the academic view
    render() {
        const container = document.getElementById('mainContent');
        
        container.innerHTML = `
            <div id="academicView" class="view active">
                <div class="welcome-banner">
                    <h2>📚 Academic Skills</h2>
                    <p>Choose a skill area to start learning</p>
                </div>
                
                <div class="cards-grid">
                    ${this.renderTopicCards()}
                </div>
            </div>
        `;
        
        this.attachEventListeners();
    },
    
    // Render academic topic cards
    renderTopicCards() {
        const topics = [
            {
                icon: '✍️',
                title: 'Note Taking',
                description: '100+ evidence-based strategies to improve your notes',
                action: 'launchNoteTaking',
                locked: false
            },
            {
                icon: '📖',
                title: 'Reading Comprehension',
                description: 'Boost understanding and retention',
                locked: true
            },
            {
                icon: '🔬',
                title: 'Research & Citations',
                description: 'Master academic research skills',
                locked: true
            },
            {
                icon: '📝',
                title: 'Essay Writing',
                description: 'Craft compelling essays',
                locked: true
            },
            {
                icon: '🧮',
                title: 'Study Techniques',
                description: 'Learn smarter, not harder',
                locked: true
            },
            {
                icon: '🎓',
                title: 'College Application',
                description: 'Navigate the application process',
                locked: true
            },
            {
                icon: '🎯',
                title: 'Test Prep',
                description: 'Ace your exams with confidence',
                locked: true
            }
        ];
        
        return topics.map(topic => {
            if (topic.locked) {
                return `
                    <div class="interactive-card locked">
                        <span class="card-icon">${topic.icon}</span>
                        <h3 class="card-title">${topic.title}</h3>
                        <p class="card-description">${topic.description}</p>
                        <span class="locked-badge">🔒 Coming Soon</span>
                    </div>
                `;
            } else {
                return `
                    <div class="interactive-card" data-action="${topic.action}">
                        <span class="card-icon">${topic.icon}</span>
                        <h3 class="card-title">${topic.title}</h3>
                        <p class="card-description">${topic.description}</p>
                        <span class="card-action">Launch app →</span>
                    </div>
                `;
            }
        }).join('');
    },
    
    // Attach event listeners
    attachEventListeners() {
        document.querySelectorAll('.interactive-card[data-action]').forEach(card => {
            card.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                
                if (action === 'launchNoteTaking') {
                    Navigation.toNoteTaking();
                    NoteTakingView.render();
                }
            });
        });
    },
    
    // Initialize academic view
    init() {
        console.log('✅ Academic view initialized');
    }
};
