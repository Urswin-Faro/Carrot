
        // Quest Progress Tracking
        const visitedSections = new Set();
        const badges = document.querySelectorAll('.badge-item');
        const progressFill = document.getElementById('progress-fill');
        const badgeCount = document.getElementById('badge-count');
        
        function unlockBadge(section) {
            if (visitedSections.has(section)) return;
            
            visitedSections.add(section);
            const badge = document.querySelector(`.badge-item[data-section="${section}"]`);
            if (badge) {
                badge.classList.remove('locked');
                badge.classList.add('unlocked');
            }
            
            // Update progress
            const progress = (visitedSections.size / 4) * 100;
            progressFill.style.width = progress + '%';
            badgeCount.textContent = visitedSections.size;
        }

        // Tab Switching
        const tabTriggers = document.querySelectorAll('.tab-trigger');
        const tabContents = document.querySelectorAll('.tab-content');

        tabTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const tabName = trigger.dataset.tab;
                
                // Remove active class from all triggers and contents
                tabTriggers.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                // Add active class to clicked trigger and corresponding content
                trigger.classList.add('active');
                document.getElementById(tabName).classList.add('active');
                
                // Unlock badge for this section
                unlockBadge(tabName);
            });
        });

        // Unlock first badge on load
        unlockBadge('varieties');
