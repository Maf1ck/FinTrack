document.addEventListener('DOMContentLoaded', function () {
    const ctxIncomeExpense = document.getElementById('incomeExpenseChart').getContext('2d');
    const gradientIncome = ctxIncomeExpense.createLinearGradient(0, 0, 0, 400);
    gradientIncome.addColorStop(0, 'rgba(46, 204, 113, 0.2)');
    gradientIncome.addColorStop(1, 'rgba(46, 204, 113, 0.0)');
    const gradientExpense = ctxIncomeExpense.createLinearGradient(0, 0, 0, 400);
    gradientExpense.addColorStop(0, 'rgba(231, 76, 60, 0.2)');
    gradientExpense.addColorStop(1, 'rgba(231, 76, 60, 0.0)');
    const incomeExpenseChart = new Chart(ctxIncomeExpense, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Income',
                    data: [12000, 15000, 13000, 16000, 17000, 19000],
                    borderColor: '#2ecc71',
                    backgroundColor: gradientIncome,
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointRadius: 0
                },
                {
                    label: 'Expense',
                    data: [9000, 10000, 11000, 12000, 12500, 13000],
                    borderColor: '#e74c3c',
                    backgroundColor: gradientExpense,
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false 
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#f0f0f0'
                    },
                    ticks: {
                        color: '#95a5a6'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#95a5a6'
                    }
                }
            }
        }
    });

    const ctxExpenseBreakdown = document.getElementById('expenseBreakdownChart').getContext('2d');

    const expenseBreakdownChart = new Chart(ctxExpenseBreakdown, {
        type: 'doughnut',
        data: {
            labels: ['Food', 'Travel', 'Entertainment', 'Shopping', 'Others'],
            datasets: [{
                data: [26.1, 22.8, 16.3, 13.1, 21.7],
                backgroundColor: [
                    '#2ecc71', 
                    '#3498db', 
                    '#f1c40f', 
                    '#e74c3c', 
                    '#7f8c8d'  
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false 
                }
            },
            cutout: '0%' 
        }
    });

    expenseBreakdownChart.config.type = 'pie';
    expenseBreakdownChart.update();
});
