# 🌟 Brio Apps - Modular Architecture

Fun Skills Training for Teens (Ages 13-21)

## 📁 Project Structure

```
brio-apps/
├── index.html              # Main entry point (lightweight shell)
├── css/
│   ├── core.css           # Base styles, variables, utilities
│   ├── components.css     # Reusable UI components
│   └── themes.css         # Color themes (Power, Chill, Focus, Party)
├── js/
│   ├── core/
│   │   ├── app.js         # Main app controller
│   │   ├── state.js       # State management & localStorage
│   │   ├── navigation.js  # View switching & routing
│   │   └── gamification.js # XP, levels, streaks
│   ├── components/
│   │   ├── modal.js       # Modal system
│   │   ├── toast.js       # Toast notifications
│   │   ├── audio.js       # Text-to-speech & sound effects
│   │   └── settings.js    # Theme, voice, preferences
│   └── views/
│       ├── home.js        # Home dashboard
│       ├── academic.js    # Academic skills hub
│       └── skills/
│           ├── note-taking.js  # Note taking app
│           └── [future skills] # Add new skills here
└── README.md
```

## 🎯 Key Features

### ✅ **5-Card Interactive System**
- Introduction → Why It Matters → How To Do It → Examples → Practice
- Each card opens a modal with detailed content
- "Read This Aloud" buttons for accessibility

### ✅ **Duolingo-Style Gamification**
- XP points and level system
- Progress bars with animations
- Streak tracking
- Achievement badges

### ✅ **Real-Time Difficulty Adjustment**
- Adaptive mode based on practice count
- Manual override (Easy/Medium/Hard/Adaptive)

### ✅ **Color Themes**
- 🔋 Power Mode (Purple)
- 🌅 Chill Vibes (Orange/Yellow)
- 🎯 Focus Zone (Blue)
- 🎉 Party Time (Pink)

### ✅ **Research-Backed Design**
- Chunking Method (5 manageable cards)
- Visual Supports (icons, colors, examples)
- Step-by-Step Instruction (4-step process)
- Immediate Feedback (instant responses)

## 🚀 How to Add a New Skill

### Step 1: Create the Skill File

Create `/js/views/skills/your-skill-name.js`:

```javascript
const YourSkillView = {
    // Render the main view
    render() {
        const container = document.getElementById('mainContent');
        
        container.innerHTML = `
            <div id="yourSkillView" class="view active">
                <!-- Your banner with stats -->
                <!-- Your 5 interactive cards -->
            </div>
        `;
        
        this.renderModals();
        this.attachEventListeners();
    },
    
    // Render modals for each card
    renderModals() {
        // Create 5 modals: intro, why, how, example, practice
    },
    
    // Attach event listeners
    attachEventListeners() {
        document.querySelectorAll('.interactive-card[data-modal]').forEach(card => {
            card.addEventListener('click', (e) => {
                Modal.open(e.currentTarget.dataset.modal);
            });
        });
        
        Modal.init();
    }
};
```

### Step 2: Add to Academic View

Edit `/js/views/academic.js` and add your skill to the topics array:

```javascript
{
    icon: '📖',
    title: 'Your Skill Name',
    description: 'Brief description',
    action: 'launchYourSkill',
    locked: false  // Set to true if not ready yet
}
```

### Step 3: Link in index.html

Add script tag to `index.html`:

```html
<script src="js/views/skills/your-skill-name.js"></script>
```

### Step 4: Create Navigation Function

Add to `app.js`:

```javascript
window.launchYourSkill = () => {
    Navigation.toYourSkill();
    YourSkillView.render();
};
```

## 🎨 Using Components

### Toast Notifications
```javascript
Toast.success('Great job!');
Toast.error('Oops, try again!');
```

### Modals
```javascript
Modal.open('yourModalId');
Modal.close('yourModalId');
```

### Audio/Text-to-Speech
```javascript
Audio.speak('Text to read aloud');
Audio.speakElement('elementId');
Audio.playSound('success'); // or 'levelup', 'open', 'close'
```

### Gamification
```javascript
Gamification.awardXP(25, 'Completed task!');
Gamification.awardBadge('Badge Name');
Gamification.updateAllStats();
```

### State Management
```javascript
AppState.get('theme');
AppState.set('difficulty', 'medium');
AppState.updateProgress({ xp: 100, level: 2 });
```

## 🎯 CSS Variables

All components use CSS variables for easy theming:

```css
--primary-color
--secondary-color
--accent-color
--bg-color
--text-color
--card-bg
--success-color
--warning-color
--danger-color
```

## 📊 State Structure

```javascript
{
    currentView: 'home',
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
}
```

## 🔧 Development Tips

1. **View Files** - Each skill is self-contained in its own file
2. **Reuse Components** - Use existing modals, cards, buttons
3. **Follow Patterns** - Look at `note-taking.js` as a template
4. **Test Thoroughly** - Check on mobile and desktop
5. **Use Console** - Watch for initialization logs

## 🐛 Debug Commands

Open browser console:

```javascript
// Reset all progress
resetApp()

// Add XP for testing
addXP(500)

// View current state
AppState.get()
```

## 📱 Responsive Design

All components are mobile-friendly:
- Cards stack on small screens
- Modals adjust to viewport
- Touch-friendly buttons
- Readable font sizes

## 🎓 Skill Areas Roadmap

- ✅ **Academic Skills** (7 topics, 1 active)
  - ✅ Note Taking Strategies
  - 🔒 Reading Comprehension
  - 🔒 Research & Citations
  - 🔒 Essay Writing
  - 🔒 Study Techniques
  - 🔒 College Application
  - 🔒 Test Prep

- 🔒 **Life Skills** (Coming Soon)
- 🔒 **Social Skills** (Coming Soon)
- 🔒 **Financial Skills** (Coming Soon)

## 📝 License

Brio Apps © 2025

---

**Built with ❤️ for teens learning essential life skills**
