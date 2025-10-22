// ================================
// Navigation Functionality
// ================================
let lastScrollTop = 0;
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('visible');
    } else {
        navbar.classList.remove('visible');
    }
    
    lastScrollTop = scrollTop;
});

// Mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================================
// Inflation Calculator
// ================================
let inflationChartInstance = null;

function calculateInflation() {
    const initialAmount = parseFloat(document.getElementById('initialAmount').value);
    const inflationRate = parseFloat(document.getElementById('inflationRate').value) / 100;
    const timeYears = parseInt(document.getElementById('timeYears').value);
    
    // Calculate future purchasing power
    const inflationMultiplier = Math.pow(1 + inflationRate, timeYears);
    const futureValue = initialAmount / inflationMultiplier;
    const lossPercentage = ((initialAmount - futureValue) / initialAmount) * 100;
    
    // Update results
    document.getElementById('originalValue').textContent = '$' + initialAmount.toLocaleString();
    document.getElementById('futureValue').textContent = '$' + Math.round(futureValue).toLocaleString();
    document.getElementById('lossPercentage').textContent = '-' + lossPercentage.toFixed(1) + '%';
    
    // Generate chart data
    const years = [];
    const values = [];
    
    for (let year = 0; year <= timeYears; year++) {
        years.push(year);
        const yearValue = initialAmount / Math.pow(1 + inflationRate, year);
        values.push(yearValue);
    }
    
    updateInflationChart(years, values, initialAmount);
}

function updateInflationChart(years, values, initialAmount) {
    const ctx = document.getElementById('inflationChart');
    
    if (inflationChartInstance) {
        inflationChartInstance.destroy();
    }
    
    inflationChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Purchasing Power',
                data: values,
                borderColor: '#ff4757',
                backgroundColor: 'rgba(255, 71, 87, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#ff4757',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }, {
                label: 'Original Value',
                data: years.map(() => initialAmount),
                borderColor: '#FFD700',
                borderWidth: 2,
                borderDash: [5, 5],
                fill: false,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e4e9f0',
                        font: {
                            size: 14,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 36, 51, 0.95)',
                    titleColor: '#FFD700',
                    bodyColor: '#e4e9f0',
                    borderColor: '#FFD700',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += '$' + Math.round(context.parsed.y).toLocaleString();
                            return label;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Years',
                        color: '#FFD700',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Value ($)',
                        color: '#FFD700',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

// Initialize inflation calculator on page load
document.addEventListener('DOMContentLoaded', () => {
    calculateInflation();
});

// ================================
// Comparison Section Tabs
// ================================
function showTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab content
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// ================================
// Comparison Chart
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('comparisonChart');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Cash (USD)', 'Stocks (3%)', 'Gold (9%)', 'Silver (12%)', 'Bitcoin (20%)'],
            datasets: [{
                label: 'Annual Return (%)',
                data: [-7, 3, 9, 12, 20],
                backgroundColor: [
                    'rgba(255, 71, 87, 0.8)',
                    'rgba(255, 165, 2, 0.8)',
                    'rgba(255, 215, 0, 0.8)',
                    'rgba(192, 192, 192, 0.8)',
                    'rgba(247, 147, 26, 0.8)'
                ],
                borderColor: [
                    '#ff4757',
                    '#ffa502',
                    '#FFD700',
                    '#C0C0C0',
                    '#F7931A'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 36, 51, 0.95)',
                    titleColor: '#FFD700',
                    bodyColor: '#e4e9f0',
                    borderColor: '#FFD700',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return 'Annual Return: ' + context.parsed.y + '%';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        font: {
                            size: 12
                        }
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Annual Return (%)',
                        color: '#FFD700',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
});

// ================================
// Gold Chart
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('goldChart');
    if (!ctx) return;
    
    const years = ['2000', '2005', '2010', '2015', '2020', '2024'];
    const prices = [300, 450, 1200, 1100, 1800, 3400];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Gold Price ($/oz)',
                data: prices,
                borderColor: '#FFD700',
                backgroundColor: 'rgba(255, 215, 0, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#FFD700',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e4e9f0',
                        font: {
                            size: 14,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 36, 51, 0.95)',
                    titleColor: '#FFD700',
                    bodyColor: '#e4e9f0',
                    borderColor: '#FFD700',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year',
                        color: '#FFD700',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Price ($/oz)',
                        color: '#FFD700',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
});

// ================================
// Silver Chart
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('silverChart');
    if (!ctx) return;
    
    const years = ['2000', '2005', '2010', '2015', '2020', '2024'];
    const prices = [5, 7, 20, 15, 24, 38];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Silver Price ($/oz)',
                data: prices,
                borderColor: '#C0C0C0',
                backgroundColor: 'rgba(192, 192, 192, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#C0C0C0',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e4e9f0',
                        font: {
                            size: 14,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 36, 51, 0.95)',
                    titleColor: '#C0C0C0',
                    bodyColor: '#e4e9f0',
                    borderColor: '#C0C0C0',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year',
                        color: '#C0C0C0',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(192, 192, 192, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Price ($/oz)',
                        color: '#C0C0C0',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(192, 192, 192, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
});

// ================================
// Bitcoin Chart
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('bitcoinChart');
    if (!ctx) return;
    
    const years = ['2013', '2015', '2017', '2019', '2021', '2024'];
    const prices = [100, 400, 10000, 7000, 50000, 60000];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label: 'Bitcoin Price ($)',
                data: prices,
                borderColor: '#F7931A',
                backgroundColor: 'rgba(247, 147, 26, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#F7931A',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e4e9f0',
                        font: {
                            size: 14,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 36, 51, 0.95)',
                    titleColor: '#F7931A',
                    bodyColor: '#e4e9f0',
                    borderColor: '#F7931A',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return 'Price: $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Year',
                        color: '#F7931A',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(247, 147, 26, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Price ($)',
                        color: '#F7931A',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(247, 147, 26, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
});

// ================================
// Case Study Chart
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('caseStudyChart');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Cash', 'Stocks', 'Gold', 'Silver', 'Bitcoin'],
            datasets: [{
                label: 'Nominal Value',
                data: [100000, 134390, 236700, 310600, 619200],
                backgroundColor: 'rgba(255, 215, 0, 0.3)',
                borderColor: '#FFD700',
                borderWidth: 2
            }, {
                label: 'Real Value (Inflation Adjusted)',
                data: [50837, 68320, 120300, 157800, 314800],
                backgroundColor: [
                    'rgba(255, 71, 87, 0.8)',
                    'rgba(255, 165, 2, 0.8)',
                    'rgba(38, 222, 129, 0.8)',
                    'rgba(38, 222, 129, 0.8)',
                    'rgba(38, 222, 129, 0.8)'
                ],
                borderColor: [
                    '#ff4757',
                    '#ffa502',
                    '#26de81',
                    '#26de81',
                    '#26de81'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e4e9f0',
                        font: {
                            size: 14,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 36, 51, 0.95)',
                    titleColor: '#FFD700',
                    bodyColor: '#e4e9f0',
                    borderColor: '#FFD700',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        font: {
                            size: 12
                        }
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Value After 10 Years ($)',
                        color: '#FFD700',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 215, 0, 0.1)'
                    },
                    ticks: {
                        color: '#a4b0be',
                        callback: function(value) {
                            return '$' + (value / 1000).toFixed(0) + 'K';
                        }
                    }
                }
            }
        }
    });
});

// ================================
// Intersection Observer for Animations
// ================================
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
    
    // Observe cards
    document.querySelectorAll('.crisis-card, .demo-card, .advice-card, .asset-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// ================================
// Scroll Progress Indicator
// ================================
window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    
    // You can add a progress bar here if desired
});

// ================================
// Console Message
// ================================
console.log('%c💰 Dollar Crisis Analysis', 'color: #FFD700; font-size: 20px; font-weight: bold;');
console.log('%cProtect your wealth with real assets!', 'color: #e4e9f0; font-size: 14px;');
console.log('%cBased on insights from Robert Kiyosaki', 'color: #a4b0be; font-size: 12px;');