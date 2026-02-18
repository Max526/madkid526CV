document.addEventListener('DOMContentLoaded', () => {
    // 1. 年份自動更新
    document.getElementById('year').textContent = new Date().getFullYear();

    // 2. 深色模式切換
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        // 切換圖示：月亮 <-> 太陽
        if (body.classList.contains('dark-mode')) {
            icon.classList.replace('ph-moon', 'ph-sun');
        } else {
            icon.classList.replace('ph-sun', 'ph-moon');
        }
    });

    // 3. 語錄功能
    const quotes = [
        { text: "Start first, then get better.", author: "Personal Reminder" },
        { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
        { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
        { text: "Code is like humor. When you have to explain it, it’s bad.", author: "Cory House" },
        { text: "Consistency is key.", author: "Unknown" }
    ];

    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    let currentIndex = 0;
    let autoInterval;

    function updateQuote(index) {
        quoteText.style.opacity = 0;
        setTimeout(() => {
            quoteText.textContent = quotes[index].text;
            quoteAuthor.textContent = `— ${quotes[index].author}`;
            quoteText.style.opacity = 1;
        }, 200);
    }

    document.getElementById('btnNext').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % quotes.length;
        updateQuote(currentIndex);
    });

    document.getElementById('btnPrev').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + quotes.length) % quotes.length;
        updateQuote(currentIndex);
    });

    document.getElementById('btnRandomQuote').addEventListener('click', () => {
        currentIndex = Math.floor(Math.random() * quotes.length);
        updateQuote(currentIndex);
    });
    
    // 4. Chart.js 技能圖表
    const ctx = document.getElementById('skillsChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Python', 'MATLAB', 'Web Dev', 'Physics', 'AI Model', 'English'],
            datasets: [{
                label: 'Proficiency',
                data: [85, 80, 70, 75, 85, 70],
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                borderColor: 'rgba(37, 99, 235, 1)',
                pointBackgroundColor: 'rgba(37, 99, 235, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(0,0,0,0.1)' },
                    grid: { color: 'rgba(0,0,0,0.1)' },
                    pointLabels: { font: { size: 12 } },
                    suggestedMin: 0,
                    suggestedMax: 100
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
    
    // 5. 底部導航選單切換 Active 狀態
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
});