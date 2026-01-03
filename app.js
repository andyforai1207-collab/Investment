// Investment Data Manager
class InvestmentDashboard {
    constructor() {
        this.rawData = [];
        this.monthlyData = [];
        this.investments = ['Standardlife', 'Scottish ', 'Aviva', 'Lloyds', 'Fidelty'];
        this.chartColors = [
            { bg: 'rgba(102, 126, 234, 0.8)', border: '#667eea' },  // Purple
            { bg: 'rgba(67, 233, 123, 0.8)', border: '#43e97b' },   // Green
            { bg: 'rgba(79, 172, 254, 0.8)', border: '#4facfe' },   // Blue
            { bg: 'rgba(240, 147, 251, 0.8)', border: '#f093fb' },  // Pink
            { bg: 'rgba(254, 225, 64, 0.8)', border: '#fee140' }    // Yellow
        ];
        this.charts = {};
        this.init();
    }

    async init() {
        await this.loadData();
        this.processData();
        this.render();
        this.renderPerformanceMetrics();
        this.renderLineChart();
        this.renderDonutChart();
        this.renderBarChart();
        this.renderSparklines();
        this.updateLastUpdateTime();
    }

    async loadData() {
        // Data embedded directly to avoid CORS issues with local files
        this.rawData = [
            { "Date": "2024-04-11 00:00:00", "Standardlife": 39174, "Scottish ": 224921, "Aviva": 182482, "Lloyds": 74251.0, "Fidelty": 60305.0 },
            { "Date": "2024-04-24 00:00:00", "Standardlife": 39106, "Scottish ": 224000, "Aviva": 181984, "Lloyds": 73724.0, "Fidelty": 59322.0 },
            { "Date": "2024-05-31 00:00:00", "Standardlife": 39480, "Scottish ": 236585, "Aviva": 184214, "Lloyds": 75322.0, "Fidelty": 62234.0 },
            { "Date": "2024-06-14 00:00:00", "Standardlife": 39716, "Scottish ": 237879, "Aviva": 185059, "Lloyds": 75735.0, "Fidelty": 61435.0 },
            { "Date": "2024-07-26 00:00:00", "Standardlife": 39818, "Scottish ": 242413, "Aviva": 185618, "Lloyds": 75708.0, "Fidelty": 63433.0 },
            { "Date": "2024-08-30 00:00:00", "Standardlife": 41070, "Scottish ": 250326, "Aviva": 189007, "Lloyds": 76819.0, "Fidelty": 63437.0 },
            { "Date": "2024-09-27 00:00:00", "Standardlife": 41213, "Scottish ": 257540, "Aviva": 191732, "Lloyds": 77965.0, "Fidelty": 64259.0 },
            { "Date": "2024-10-25 00:00:00", "Standardlife": 41389, "Scottish ": 262540, "Aviva": 193043, "Lloyds": 79241.0, "Fidelty": 64561.0 },
            { "Date": "2024-11-29 00:00:00", "Standardlife": 41674, "Scottish ": 270669, "Aviva": 194303, "Lloyds": 80472.0, "Fidelty": 67848.0 },
            { "Date": "2024-12-20 00:00:00", "Standardlife": 41549, "Scottish ": 268385, "Aviva": 192500, "Lloyds": 79422.0, "Fidelty": 70934.0 },
            { "Date": "2025-01-31 00:00:00", "Standardlife": 42531, "Scottish ": 288800, "Aviva": 199370, "Lloyds": 82979.0, "Fidelty": 74275.0 },
            { "Date": "2025-02-28 00:00:00", "Standardlife": 42390, "Scottish ": 287241, "Aviva": 196916, "Lloyds": 82879.0, "Fidelty": 69029.0 },
            { "Date": "2025-03-21 00:00:00", "Standardlife": 41469, "Scottish ": 281080, "Aviva": 195985, "Lloyds": 81007.0, "Fidelty": 66762.0 },
            { "Date": "2025-04-25 00:00:00", "Standardlife": 40700, "Scottish ": 280275, "Aviva": 192271, "Lloyds": 77281.0, "Fidelty": 66231.0 },
            { "Date": "2025-05-30 00:00:00", "Standardlife": 42043, "Scottish ": 300700, "Aviva": 200082, "Lloyds": 81422.0, "Fidelty": 73063.0 },
            { "Date": "2025-06-27 00:00:00", "Standardlife": 42268, "Scottish ": 308888, "Aviva": 202169, "Lloyds": 82893.0, "Fidelty": 74304.0 },
            { "Date": "2025-07-25 00:00:00", "Standardlife": 43280, "Scottish ": 325126, "Aviva": 208256, "Lloyds": 86618.0, "Fidelty": 76228.0 },
            { "Date": "2025-08-29 00:00:00", "Standardlife": 43545, "Scottish ": 333325, "Aviva": 212919, "Lloyds": 87893.0, "Fidelty": 77367.0 },
            { "Date": "2025-09-26 00:00:00", "Standardlife": 44204, "Scottish ": 343945, "Aviva": 221067, "Lloyds": 90558.0, "Fidelty": 82200.0 },
            { "Date": "2025-10-31 00:00:00", "Standardlife": 45564, "Scottish ": 365864, "Aviva": 229686, "Lloyds": 95482.0, "Fidelty": 88792.0 },
            { "Date": "2025-11-28 00:00:00", "Standardlife": 45416, "Scottish ": 361856, "Aviva": 232041, "Lloyds": 94506.0, "Fidelty": 88150.0 },
            { "Date": "2025-12-26 00:00:00", "Standardlife": 45520, "Scottish ": 366192, "Aviva": 235895, "Lloyds": 94885.0, "Fidelty": 88937.0 },
            { "Date": "2026-01-02 00:00:00", "Standardlife": 45622, "Scottish ": 369242, "Aviva": 235690, "Lloyds": 95484.0, "Fidelty": 88298.0 }
        ];
    }

    processData() {
        // Group data by month and get the last entry for each month
        const monthlyMap = new Map();

        this.rawData.forEach(entry => {
            if (entry.Date === 'NaT' || !entry.Date) return;

            const date = new Date(entry.Date);
            if (isNaN(date.getTime())) return;

            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            const monthName = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

            // Keep the latest entry for each month
            if (!monthlyMap.has(monthKey) || new Date(monthlyMap.get(monthKey).Date) < date) {
                monthlyMap.set(monthKey, {
                    ...entry,
                    monthKey,
                    monthName,
                    date
                });
            }
        });

        // Convert to array and sort by date
        this.monthlyData = Array.from(monthlyMap.values())
            .sort((a, b) => a.date - b.date);
    }

    formatCurrency(value) {
        if (value === null || value === undefined || isNaN(value)) return '£0';
        return new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    }

    formatPercentage(value) {
        if (value === null || value === undefined || isNaN(value)) return '0%';
        const sign = value >= 0 ? '+' : '';
        return `${sign}${value.toFixed(2)}%`;
    }

    calculateChange(currentValue, previousValue) {
        if (!previousValue || previousValue === 0) return { amount: 0, percentage: 0 };

        const amount = currentValue - previousValue;
        const percentage = (amount / previousValue) * 100;

        return { amount, percentage };
    }

    createInvestmentCard(investmentName, index) {
        const card = document.createElement('div');
        card.className = 'investment-card';
        card.id = `investment-${investmentName.trim()}`;

        const currentMonth = this.monthlyData[this.monthlyData.length - 1];
        const currentValue = currentMonth[investmentName] || 0;

        card.innerHTML = `
            <div class="card-header">
                <h2 class="investment-name">${investmentName.trim()}</h2>
                <div class="current-value">
                    <div class="value-label">Current Value</div>
                    <div class="value-amount">${this.formatCurrency(currentValue)}</div>
                </div>
            </div>
            
            <div class="dropdown-section">
                <label class="dropdown-label" for="select-${investmentName.trim()}">
                    Compare Months
                </label>
                <select class="month-selector" id="select-${investmentName.trim()}" 
                        onchange="dashboard.updateStats('${investmentName}', this.value)">
                    <option value="">Select a month to compare</option>
                    ${this.generateMonthOptions()}
                </select>
            </div>
            
            <div class="stats-display" id="stats-${investmentName.trim()}">
                <div class="stat-item">
                    <div class="stat-label">Change</div>
                    <div class="stat-value">-</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Percentage</div>
                    <div class="stat-value">-</div>
                </div>
            </div>
        `;

        return card;
    }

    generateMonthOptions() {
        return this.monthlyData
            .map((data, index) => {
                return `<option value="${index}">${data.monthName}</option>`;
            })
            .reverse()
            .join('');
    }

    updateStats(investmentName, monthIndex) {
        if (!monthIndex) {
            // Reset to empty state
            const statsContainer = document.getElementById(`stats-${investmentName.trim()}`);
            statsContainer.innerHTML = `
                <div class="stat-item">
                    <div class="stat-label">Change</div>
                    <div class="stat-value">-</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Percentage</div>
                    <div class="stat-value">-</div>
                </div>
            `;
            return;
        }

        const currentMonth = this.monthlyData[this.monthlyData.length - 1];
        const selectedMonth = this.monthlyData[parseInt(monthIndex)];

        const currentValue = currentMonth[investmentName] || 0;
        const selectedValue = selectedMonth[investmentName] || 0;

        const { amount, percentage } = this.calculateChange(currentValue, selectedValue);

        const statsContainer = document.getElementById(`stats-${investmentName.trim()}`);
        const isPositive = amount >= 0;

        statsContainer.innerHTML = `
            <div class="stat-item">
                <div class="stat-label">Change</div>
                <div class="stat-value ${isPositive ? 'positive' : 'negative'}">
                    ${this.formatCurrency(Math.abs(amount))}
                </div>
            </div>
            <div class="stat-item">
                <div class="stat-label">Percentage</div>
                <div class="stat-value ${isPositive ? 'positive' : 'negative'}">
                    ${this.formatPercentage(percentage)}
                </div>
            </div>
        `;
    }

    createTotalCard() {
        const card = document.createElement('div');
        card.className = 'total-card';

        const currentMonth = this.monthlyData[this.monthlyData.length - 1];
        const totalValue = this.calculateTotalExcludingFidelity(currentMonth);

        card.innerHTML = `
            <div class="card-header">
                <h2 class="investment-name">💰 Total Portfolio</h2>
                <div class="current-value">
                    <div class="value-label">Total Value (Excluding Fidelity)</div>
                    <div class="value-amount">${this.formatCurrency(totalValue)}</div>
                </div>
            </div>
            
            <div class="dropdown-section">
                <label class="dropdown-label" for="select-total">
                    Compare Months
                </label>
                <select class="month-selector" id="select-total" 
                        onchange="dashboard.updateTotalStats(this.value)">
                    <option value="">Select a month to compare</option>
                    ${this.generateMonthOptions()}
                </select>
            </div>
            
            <div class="stats-display" id="stats-total">
                <div class="stat-item">
                    <div class="stat-label">Total Change</div>
                    <div class="stat-value">-</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Percentage</div>
                    <div class="stat-value">-</div>
                </div>
            </div>
        `;

        return card;
    }

    calculateTotalExcludingFidelity(monthData) {
        let total = 0;
        this.investments.forEach(inv => {
            if (inv.trim().toLowerCase() !== 'fidelty') {
                total += monthData[inv] || 0;
            }
        });
        return total;
    }

    updateTotalStats(monthIndex) {
        if (!monthIndex) {
            const statsContainer = document.getElementById('stats-total');
            statsContainer.innerHTML = `
                <div class="stat-item">
                    <div class="stat-label">Total Change</div>
                    <div class="stat-value">-</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">Percentage</div>
                    <div class="stat-value">-</div>
                </div>
            `;
            return;
        }

        const currentMonth = this.monthlyData[this.monthlyData.length - 1];
        const selectedMonth = this.monthlyData[parseInt(monthIndex)];

        const currentTotal = this.calculateTotalExcludingFidelity(currentMonth);
        const selectedTotal = this.calculateTotalExcludingFidelity(selectedMonth);

        const { amount, percentage } = this.calculateChange(currentTotal, selectedTotal);

        const statsContainer = document.getElementById('stats-total');
        const isPositive = amount >= 0;

        statsContainer.innerHTML = `
            <div class="stat-item">
                <div class="stat-label">Total Change</div>
                <div class="stat-value ${isPositive ? 'positive' : 'negative'}">
                    ${this.formatCurrency(Math.abs(amount))}
                </div>
            </div>
            <div class="stat-item">
                <div class="stat-label">Percentage</div>
                <div class="stat-value ${isPositive ? 'positive' : 'negative'}">
                    ${this.formatPercentage(percentage)}
                </div>
            </div>
        `;
    }

    render() {
        const container = document.getElementById('investmentsContainer');
        const totalContainer = document.getElementById('totalCard');

        // Clear existing content
        container.innerHTML = '';

        // Create investment cards
        this.investments.forEach((investment, index) => {
            const card = this.createInvestmentCard(investment, index);
            container.appendChild(card);
        });

        // Create total card
        const totalCard = this.createTotalCard();
        totalContainer.innerHTML = '';
        totalContainer.appendChild(totalCard);
    }

    updateLastUpdateTime() {
        const lastUpdateElement = document.getElementById('lastUpdate');
        if (this.monthlyData.length > 0) {
            const lastDate = this.monthlyData[this.monthlyData.length - 1].date;
            lastUpdateElement.textContent = lastDate.toLocaleDateString('en-GB', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
    }

    // ==================== CHART RENDERING METHODS ====================

    renderPerformanceMetrics() {
        const panel = document.getElementById('metricsPanel');
        const currentMonth = this.monthlyData[this.monthlyData.length - 1];
        const firstMonth = this.monthlyData[0];

        // Calculate metrics
        const totalCurrent = this.calculateTotalExcludingFidelity(currentMonth);
        const totalFirst = this.calculateTotalExcludingFidelity(firstMonth);
        const totalGain = totalCurrent - totalFirst;
        const totalGainPercent = ((totalGain / totalFirst) * 100).toFixed(2);

        // Find best performer
        let bestPerformer = { name: '', percent: 0 };
        this.investments.forEach(inv => {
            const current = currentMonth[inv] || 0;
            const first = firstMonth[inv] || 0;
            const percent = first > 0 ? ((current - first) / first) * 100 : 0;
            if (percent > bestPerformer.percent) {
                bestPerformer = { name: inv.trim(), percent };
            }
        });

        // Calculate average monthly growth
        const months = this.monthlyData.length - 1;
        const avgMonthlyGrowth = months > 0 ? (totalGainPercent / months).toFixed(2) : 0;

        panel.innerHTML = `
            <div class="metric-card">
                <div class="metric-icon">📈</div>
                <div class="metric-label">Total Gain (Ex. Fidelity)</div>
                <div class="metric-value ${totalGain >= 0 ? 'positive' : 'negative'}">${this.formatCurrency(totalGain)}</div>
                <div class="metric-subtext">${totalGainPercent}% since April 2024</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🏆</div>
                <div class="metric-label">Best Performer</div>
                <div class="metric-value">${bestPerformer.name}</div>
                <div class="metric-subtext">+${bestPerformer.percent.toFixed(2)}% growth</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">📊</div>
                <div class="metric-label">Avg Monthly Growth</div>
                <div class="metric-value positive">+${avgMonthlyGrowth}%</div>
                <div class="metric-subtext">Over ${months} months</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">💰</div>
                <div class="metric-label">Portfolio Value</div>
                <div class="metric-value">${this.formatCurrency(totalCurrent)}</div>
                <div class="metric-subtext">Excluding Fidelity</div>
            </div>
        `;
    }

    renderLineChart() {
        const ctx = document.getElementById('lineChart').getContext('2d');

        const labels = this.monthlyData.map(d => d.monthName.replace(' ', '\n'));

        const datasets = this.investments.map((inv, index) => ({
            label: inv.trim(),
            data: this.monthlyData.map(d => d[inv] || 0),
            borderColor: this.chartColors[index].border,
            backgroundColor: this.chartColors[index].bg.replace('0.8', '0.1'),
            borderWidth: 2,
            tension: 0.4,
            fill: false,
            pointRadius: 3,
            pointHoverRadius: 6
        }));

        this.charts.line = new Chart(ctx, {
            type: 'line',
            data: { labels, datasets },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#a8b2d1',
                            usePointStyle: true,
                            padding: 15
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(21, 25, 51, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#a8b2d1',
                        borderColor: 'rgba(102, 126, 234, 0.3)',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => `${context.dataset.label}: ${this.formatCurrency(context.raw)}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#6b7688', maxRotation: 45 }
                    },
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: {
                            color: '#6b7688',
                            callback: (value) => '£' + (value / 1000).toFixed(0) + 'k'
                        }
                    }
                }
            }
        });
    }

    renderDonutChart() {
        const ctx = document.getElementById('donutChart').getContext('2d');
        const currentMonth = this.monthlyData[this.monthlyData.length - 1];

        const labels = this.investments.map(inv => inv.trim());
        const data = this.investments.map(inv => currentMonth[inv] || 0);

        this.charts.donut = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels,
                datasets: [{
                    data,
                    backgroundColor: this.chartColors.map(c => c.bg),
                    borderColor: this.chartColors.map(c => c.border),
                    borderWidth: 2,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#a8b2d1',
                            usePointStyle: true,
                            padding: 12
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(21, 25, 51, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#a8b2d1',
                        borderColor: 'rgba(102, 126, 234, 0.3)',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percent = ((context.raw / total) * 100).toFixed(1);
                                return `${context.label}: ${this.formatCurrency(context.raw)} (${percent}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    renderBarChart() {
        const ctx = document.getElementById('barChart').getContext('2d');

        // Calculate month-over-month changes for total portfolio
        const changes = [];
        const labels = [];

        for (let i = 1; i < this.monthlyData.length; i++) {
            const current = this.calculateTotalExcludingFidelity(this.monthlyData[i]);
            const previous = this.calculateTotalExcludingFidelity(this.monthlyData[i - 1]);
            const change = current - previous;
            changes.push(change);
            labels.push(this.monthlyData[i].monthName.split(' ')[0].substring(0, 3) + ' ' +
                this.monthlyData[i].monthName.split(' ')[1].substring(2));
        }

        this.charts.bar = new Chart(ctx, {
            type: 'bar',
            data: {
                labels,
                datasets: [{
                    label: 'Monthly Change',
                    data: changes,
                    backgroundColor: changes.map(c => c >= 0 ? 'rgba(67, 233, 123, 0.7)' : 'rgba(250, 112, 154, 0.7)'),
                    borderColor: changes.map(c => c >= 0 ? '#43e97b' : '#fa709a'),
                    borderWidth: 2,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(21, 25, 51, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#a8b2d1',
                        borderColor: 'rgba(102, 126, 234, 0.3)',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (context) => {
                                const sign = context.raw >= 0 ? '+' : '';
                                return `Change: ${sign}${this.formatCurrency(context.raw)}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#6b7688' }
                    },
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: {
                            color: '#6b7688',
                            callback: (value) => {
                                const sign = value >= 0 ? '+' : '';
                                return sign + '£' + (value / 1000).toFixed(0) + 'k';
                            }
                        }
                    }
                }
            }
        });
    }

    renderSparklines() {
        this.investments.forEach((investment, index) => {
            const cardId = `investment-${investment.trim()}`;
            const card = document.getElementById(cardId);
            if (!card) return;

            // Create sparkline container
            const sparklineDiv = document.createElement('div');
            sparklineDiv.className = 'sparkline-container';
            sparklineDiv.innerHTML = `
                <div class="sparkline-label">12-Month Trend</div>
                <div class="sparkline-wrapper">
                    <canvas id="sparkline-${investment.trim()}"></canvas>
                </div>
            `;
            card.appendChild(sparklineDiv);

            // Get data for sparkline (last 12 months or all available)
            const sparkData = this.monthlyData.slice(-12).map(d => d[investment] || 0);
            const ctx = document.getElementById(`sparkline-${investment.trim()}`).getContext('2d');

            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: sparkData.map(() => ''),
                    datasets: [{
                        data: sparkData,
                        borderColor: this.chartColors[index].border,
                        backgroundColor: this.chartColors[index].bg.replace('0.8', '0.2'),
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true,
                        pointRadius: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false }, tooltip: { enabled: false } },
                    scales: {
                        x: { display: false },
                        y: { display: false }
                    }
                }
            });
        });
    }
}

// Initialize dashboard
let dashboard;
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new InvestmentDashboard();
});
