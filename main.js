// Sayfa yüklendiğinde animasyonları etkinleştir
        document.addEventListener('DOMContentLoaded', function() {
            // Smooth scroll için linkleri seç
            const navLinks = document.querySelectorAll('a[href^="#"]');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                });
            });
            
            // Elemanların ekranda görünürlüğünü kontrol et
            const sections = document.querySelectorAll('.section, .timeline, .achievements');
            
            function checkVisibility() {
                sections.forEach(section => {
                    const sectionTop = section.getBoundingClientRect().top;
                    if (sectionTop < window.innerHeight * 0.85) {
                        section.classList.add('animate');
                    }
                });
            }
            
            // Scroll eventi
            window.addEventListener('scroll', checkVisibility);
            
            // Sayfa yüklendiğinde de kontrol et
            checkVisibility();
            
            // Başarılar sayaç animasyonu
            const trophyCounts = document.querySelectorAll('.trophy-count');
            let animationStarted = false;
            
            function animateTrophyCounts() {
                if (animationStarted) return;
                
                animationStarted = true;
                
                trophyCounts.forEach(count => {
                    const target = parseInt(count.textContent);
                    const duration = 2000; // ms cinsinden süre
                    const frameDuration = 1000 / 60; // 60fps
                    const totalFrames = Math.round(duration / frameDuration);
                    let frame = 0;
                    
                    count.textContent = '0';
                    
                    const counter = setInterval(() => {
                        frame++;
                        const progress = frame / totalFrames;
                        const currentCount = Math.round(progress * target);
                        
                        if (currentCount <= target) {
                            count.textContent = currentCount;
                        }
                        
                        if (frame === totalFrames) {
                            clearInterval(counter);
                        }
                    }, frameDuration);
                });
            }
            
            // Başarılar bölümü görünür olduğunda sayaç animasyonunu başlat
            const achievementsSection = document.querySelector('.achievements');
            
            function checkAchievementsVisibility() {
                const achievementsBounding = achievementsSection.getBoundingClientRect();
                
                if (achievementsBounding.top < window.innerHeight * 0.8) {
                    animateTrophyCounts();
                    // Artık kontrol etmeye gerek yok
                    window.removeEventListener('scroll', checkAchievementsVisibility);
                }
            }
            
            window.addEventListener('scroll', checkAchievementsVisibility);
            // İlk yüklemede de kontrol et
            checkAchievementsVisibility();
        });