// Chart initialization
document.addEventListener('DOMContentLoaded', function() {
    // Response Time Chart
    const responseTimeCtx = document.getElementById('responseTimeChart');
    if (responseTimeCtx) {
        new Chart(responseTimeCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Urban', 'Suburban', 'Rural', 'With EchoQnet'],
                datasets: [{
                    label: 'Average Response Time (minutes)',
                    data: [8, 14, 32, 5],
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.7)',
                        'rgba(255, 159, 64, 0.7)',
                        'rgba(255, 205, 86, 0.7)',
                        'rgba(75, 192, 192, 0.7)'
                    ],
                    borderColor: [
                        'rgb(255, 99, 132)',
                        'rgb(255, 159, 64)',
                        'rgb(255, 205, 86)',
                        'rgb(75, 192, 192)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Minutes'
                        }
                    }
                }
            }
        });
    }
    
    // Metrics Chart
    const metricsCtx = document.getElementById('metricsChart');
    if (metricsCtx) {
        new Chart(metricsCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Medical', 'Accident', 'Natural', 'Fire', 'Other'],
                datasets: [{
                    label: 'Emergency Types',
                    data: [40, 25, 15, 10, 10],
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.7)',
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(255, 206, 86, 0.7)',
                        'rgba(75, 192, 192, 0.7)',
                        'rgba(153, 102, 255, 0.7)'
                    ],
                    borderWidth: 1
                }]
            }
        });
    }
    
    // Volunteer Chart
    const volunteerCtx = document.getElementById('volunteerChart');
    if (volunteerCtx) {
        new Chart(volunteerCtx.getContext('2d'), {
            type: 'pie',
            data: {
                labels: ['Medical Professionals', 'First Aid Certified', 'Community Volunteers'],
                datasets: [{
                    data: [28, 43, 76],
                    backgroundColor: [
                        'rgba(75, 192, 192, 0.7)',
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(153, 102, 255, 0.7)'
                    ],
                    borderWidth: 1
                }]
            }
        });
    }
    
    // Resource Chart
    const resourceCtx = document.getElementById('resourceChart');
    if (resourceCtx) {
        new Chart(resourceCtx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Ambulances', 'Response Teams', 'Emergency Beds'],
                datasets: [{
                    label: 'Resource Allocation',
                    data: [8, 15, 24],
                    backgroundColor: [
                        'rgba(75, 192, 192, 0.7)',
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(153, 102, 255, 0.7)'
                    ],
                    borderWidth: 1
                }]
            }
        });
    }
    
    // Regional Chart
    const regionalCtx = document.getElementById('regionalChart');
    if (regionalCtx) {
        new Chart(regionalCtx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['North', 'South', 'East', 'West'],
                datasets: [{
                    label: 'Incidents by Region',
                    data: [12, 8, 3, 2],
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.7)',
                        'rgba(255, 159, 64, 0.7)',
                        'rgba(75, 192, 192, 0.7)',
                        'rgba(153, 102, 255, 0.7)'
                    ],
                    borderColor: [
                        'rgb(255, 99, 132)',
                        'rgb(255, 159, 64)',
                        'rgb(75, 192, 192)',
                        'rgb(153, 102, 255)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Feature tabs
    const featureTabs = document.querySelectorAll('.feature-tab');
    featureTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab
            featureTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show relevant demo
            document.getElementById('triage-demo').style.display = 'none';
            document.getElementById('mesh-demo').style.display = 'none';
            document.getElementById('accessibility-demo').style.display = 'none';
            document.getElementById(`${tabId}-demo`).style.display = 'block';
        });
    });
    
    // Animate heatmap points
    const heatmapPoints = document.querySelectorAll('.heatmap-point');
    heatmapPoints.forEach(point => {
        setInterval(() => {
            const pulse = point.cloneNode(true);
            pulse.style.position = 'absolute';
            pulse.style.opacity = '0';
            pulse.style.transform = 'translate(-50%, -50%) scale(2)';
            pulse.style.transition = 'all 1.5s ease-out';
            
            point.parentElement.appendChild(pulse);
            
            setTimeout(() => {
                pulse.remove();
            }, 1500);
        }, 2000 + Math.random() * 2000);
    });
});

// Demo functions
function analyzeEmergency() {
    document.getElementById('ai-response').style.display = 'block';
}

function simulateMessageRouting() {
    const progresses = document.querySelectorAll('.progress-bar');
    progresses[0].style.width = '100%';
    progresses[1].style.width = '100%';
    progresses[2].style.width = '100%';
    
    setTimeout(() => {
        alert('Message successfully routed to responder through mesh network!');
    }, 1500);
}

// Enhanced initialization for index page
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation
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

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(29, 53, 87, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(29, 53, 87, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // SOS button emergency detection
    const sosButton = document.querySelector('.sos-button');
    if (sosButton) {
        // Long press detection
        let pressTimer;
        
        sosButton.addEventListener('mousedown', function() {
            pressTimer = window.setTimeout(function() {
                // Emergency trigger after 2 seconds
                document.querySelector('.sos-button').style.background = 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)';
                document.querySelector('.sos-button').style.animation = 'none';
                alert('Emergency alert activated! Help is on the way.');
            }, 2000);
        });

        sosButton.addEventListener('mouseup', function() {
            clearTimeout(pressTimer);
        });

        sosButton.addEventListener('mouseleave', function() {
            clearTimeout(pressTimer);
        });

        // Touch events for mobile
        sosButton.addEventListener('touchstart', function(e) {
            e.preventDefault();
            pressTimer = window.setTimeout(function() {
                document.querySelector('.sos-button').style.background = 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)';
                document.querySelector('.sos-button').style.animation = 'none';
                alert('Emergency alert activated! Help is on the way.');
            }, 2000);
        });

        sosButton.addEventListener('touchend', function() {
            clearTimeout(pressTimer);
        });
    }

    // Initialize any charts on the page
    initializeCharts();
});

// Keep your existing chart initialization and other functions...