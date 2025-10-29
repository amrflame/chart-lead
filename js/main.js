// DataViz Pro - Main JavaScript

class DataVizPro {
    constructor() {
        this.charts = new AdvancedCharts();
        this.currentTheme = 'dark';
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        this.setupThemeToggle();
        this.loadDataTypeCards();
        this.setupIntersectionObserver();
        this.setupHeroChart();
        this.setupEventListeners();
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.textContent = this.currentTheme === 'dark' ? '🌙' : '☀️';
        }
    }

    loadDataTypeCards() {
        const container = document.querySelector('.data-types-grid');
        if (!container) return;

        Object.entries(DataVizData.dataCategories).forEach(([key, category]) => {
            const card = this.createDataTypeCard(key, category);
            container.appendChild(card);
        });
    }

    createDataTypeCard(key, category) {
        const card = document.createElement('div');
        card.className = 'data-type-card fade-in-on-scroll';
        card.dataset.category = key;

        card.innerHTML = `
            <div class="card-header">
                <div class="card-icon">${category.icon}</div>
                <h3 class="card-title">${category.name}</h3>
            </div>
            <p class="card-description">${category.description}</p>
            
            <div class="chart-types">
                ${category.recommended_charts.map(chartType => 
                    `<span class="chart-type-tag" data-chart="${chartType}">
                        ${DataVizData.chartTypes[chartType]?.name || chartType}
                    </span>`
                ).join('')}
            </div>
            
            <div class="chart-preview" id="preview-${key}"></div>
            
            <div class="card-actions">
                <button class="btn btn-primary btn-small" onclick="dataVizPro.showExamples('${key}')">
                    عرض الأمثلة
                </button>
                <button class="btn btn-secondary btn-small" onclick="dataVizPro.openWizard('${key}')">
                    دليل الاختيار
                </button>
            </div>
        `;

        // Add hover effects
        const previewContainer = card.querySelector('.chart-preview');
        
        // Set initial placeholder
        previewContainer.innerHTML = '<div class="preview-placeholder">مرر فوق الكارد لمشاهدة مثال</div>';
        
        card.addEventListener('mouseenter', () => {
            this.showCategoryPreview(key, previewContainer);
        });

        card.addEventListener('mouseleave', () => {
            previewContainer.innerHTML = '<div class="preview-placeholder">مرر فوق الكارد لمشاهدة مثال</div>';
        });

        // Add click events to chart type tags
        const chartTypeTags = card.querySelectorAll('.chart-type-tag');
        chartTypeTags.forEach(tag => {
            tag.addEventListener('click', (e) => {
                e.stopPropagation();
                const chartType = tag.dataset.chart;
                this.showChartModal(chartType);
            });
        });

        return card;
    }

    showCategoryPreview(category, container) {
        const categoryData = DataVizData.dataCategories[category];
        if (!categoryData) return;
        
        // Show a simple preview chart for each category
        this.createCategoryPreview(category, container);
    }

    createCategoryPreview(category, container) {
        const w = 300, h = 200;
        container.innerHTML = '';
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Create category-specific preview
        switch(category) {
            case 'nominal':
                this.drawSimpleBar(svg, w, h);
                break;
            case 'quantitative':
                this.drawSimpleHistogram(svg, w, h);
                break;
            case 'timeseries':
                this.drawSimpleLine(svg, w, h);
                break;
            case 'multivariate':
                this.drawSimpleScatter(svg, w, h);
                break;
            case 'hierarchical':
                this.drawSimpleTreemap(svg, w, h);
                break;
            case 'geographical':
                this.drawSimpleMap(svg, w, h);
                break;
            default:
                this.drawPlaceholder(svg, w, h);
        }
    }

    drawSimpleBar(svg, w, h) {
        const data = [30, 45, 35, 50];
        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
        const barWidth = w / data.length * 0.8;
        const maxValue = Math.max(...data);
        const margin = 40;
        
        data.forEach((value, i) => {
            const barHeight = (value / maxValue) * (h - margin * 2);
            const x = i * (w / data.length) + (w / data.length - barWidth) / 2;
            const y = h - margin - barHeight;
            
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', barWidth);
            rect.setAttribute('height', barHeight);
            rect.setAttribute('fill', colors[i]);
            rect.setAttribute('rx', '4');
            svg.appendChild(rect);
        });
        
        // Title
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 20);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '12');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مثال: رسم أعمدة';
        svg.appendChild(title);
    }

    drawSimpleHistogram(svg, w, h) {
        const data = [15, 25, 35, 20, 10];
        const colors = ['#10b981'];
        const barWidth = w / data.length * 0.9;
        const maxValue = Math.max(...data);
        const margin = 40;
        
        data.forEach((value, i) => {
            const barHeight = (value / maxValue) * (h - margin * 2);
            const x = i * (w / data.length);
            const y = h - margin - barHeight;
            
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', barWidth);
            rect.setAttribute('height', barHeight);
            rect.setAttribute('fill', colors[0]);
            rect.setAttribute('stroke', 'white');
            rect.setAttribute('stroke-width', '1');
            svg.appendChild(rect);
        });
        
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 20);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '12');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مثال: مدرج تكراري';
        svg.appendChild(title);
    }

    drawSimpleLine(svg, w, h) {
        const data = [20, 35, 25, 45, 40, 50];
        const margin = 40;
        const maxValue = Math.max(...data);
        
        // Line path
        let pathData = '';
        data.forEach((value, i) => {
            const x = margin + (i * (w - margin * 2) / (data.length - 1));
            const y = h - margin - (value / maxValue) * (h - margin * 2);
            
            if (i === 0) {
                pathData += `M ${x} ${y}`;
            } else {
                pathData += ` L ${x} ${y}`;
            }
            
            // Points
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', '3');
            circle.setAttribute('fill', '#3b82f6');
            svg.appendChild(circle);
        });
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathData);
        path.setAttribute('stroke', '#3b82f6');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('fill', 'none');
        svg.appendChild(path);
        
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 20);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '12');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مثال: رسم خطي';
        svg.appendChild(title);
    }

    drawSimpleScatter(svg, w, h) {
        const data = [
            [20, 30], [35, 45], [25, 25], [45, 55], [40, 35], [50, 60]
        ];
        const margin = 40;
        const maxX = Math.max(...data.map(d => d[0]));
        const maxY = Math.max(...data.map(d => d[1]));
        
        data.forEach(point => {
            const x = margin + (point[0] / maxX) * (w - margin * 2);
            const y = h - margin - (point[1] / maxY) * (h - margin * 2);
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', '5');
            circle.setAttribute('fill', '#8b5cf6');
            circle.setAttribute('opacity', '0.7');
            svg.appendChild(circle);
        });
        
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 20);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '12');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مثال: رسم تشتت';
        svg.appendChild(title);
    }

    drawSimpleTreemap(svg, w, h) {
        const data = [40, 30, 20, 10];
        const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6'];
        let currentY = 40;
        
        data.forEach((value, i) => {
            const rectHeight = (value / 100) * (h - 60);
            const rectWidth = w * 0.8;
            const x = (w - rectWidth) / 2;
            
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', currentY);
            rect.setAttribute('width', rectWidth);
            rect.setAttribute('height', rectHeight);
            rect.setAttribute('fill', colors[i]);
            rect.setAttribute('stroke', 'white');
            rect.setAttribute('stroke-width', '2');
            rect.setAttribute('rx', '4');
            svg.appendChild(rect);
            
            currentY += rectHeight + 5;
        });
        
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 20);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '12');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مثال: خريطة شجرية';
        svg.appendChild(title);
    }

    drawSimpleMap(svg, w, h) {
        const regions = [
            {x: 60, y: 60, width: 80, height: 50},
            {x: 160, y: 80, width: 70, height: 40},
            {x: 100, y: 130, width: 90, height: 45}
        ];
        const colors = ['#06b6d4', '#0891b2', '#0e7490'];
        
        regions.forEach((region, i) => {
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', region.x);
            rect.setAttribute('y', region.y);
            rect.setAttribute('width', region.width);
            rect.setAttribute('height', region.height);
            rect.setAttribute('fill', colors[i]);
            rect.setAttribute('stroke', 'white');
            rect.setAttribute('stroke-width', '2');
            rect.setAttribute('rx', '6');
            svg.appendChild(rect);
        });
        
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 20);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '12');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مثال: خريطة جغرافية';
        svg.appendChild(title);
    }

    drawPlaceholder(svg, w, h) {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', w/4);
        rect.setAttribute('y', h/4);
        rect.setAttribute('width', w/2);
        rect.setAttribute('height', h/2);
        rect.setAttribute('fill', '#374151');
        rect.setAttribute('stroke', '#6b7280');
        rect.setAttribute('stroke-width', '2');
        rect.setAttribute('stroke-dasharray', '5,5');
        rect.setAttribute('rx', '8');
        svg.appendChild(rect);
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', w/2);
        text.setAttribute('y', h/2);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '14');
        text.setAttribute('fill', '#9ca3af');
        text.textContent = '📊';
        svg.appendChild(text);
    }

    setupHeroChart() {
        const heroChart = document.getElementById('heroChart');
        if (heroChart) {
            // Create an animated demo chart
            this.createHeroAnimation(heroChart);
        }
    }

    createHeroAnimation(container) {
        const w = 400, h = 300;
        container.innerHTML = '';
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Animated background grid
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
        pattern.setAttribute('id', 'grid');
        pattern.setAttribute('width', '20');
        pattern.setAttribute('height', '20');
        pattern.setAttribute('patternUnits', 'userSpaceOnUse');
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M 20 0 L 0 0 0 20');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', 'rgba(59,130,246,0.1)');
        path.setAttribute('stroke-width', '1');
        
        pattern.appendChild(path);
        defs.appendChild(pattern);
        svg.appendChild(defs);

        const gridBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        gridBg.setAttribute('width', w);
        gridBg.setAttribute('height', h);
        gridBg.setAttribute('fill', 'url(#grid)');
        svg.appendChild(gridBg);

        // Animated chart elements
        this.createAnimatedElements(svg, w, h);
    }

    createAnimatedElements(svg, w, h) {
        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
        
        // Create floating chart icons
        for (let i = 0; i < 6; i++) {
            const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            g.setAttribute('class', 'float-animation');
            g.style.animationDelay = `${i * 0.5}s`;
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', 50 + (i * 60));
            circle.setAttribute('cy', 100 + (i % 2) * 80);
            circle.setAttribute('r', 20 + (i % 3) * 5);
            circle.setAttribute('fill', colors[i % colors.length]);
            circle.setAttribute('opacity', '0.7');
            
            g.appendChild(circle);
            svg.appendChild(g);
        }

        // Title
        const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 50);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '24');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'DataViz Pro';
        svg.appendChild(title);
    }

    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, this.observerOptions);

        // Observe all elements with scroll animations
        document.querySelectorAll('.fade-in-on-scroll, .slide-in-left-on-scroll, .slide-in-right-on-scroll, .scale-in-on-scroll')
            .forEach(el => observer.observe(el));
    }

    setupEventListeners() {
        // Chart type tag clicks
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('chart-type-tag')) {
                const chartType = e.target.dataset.chart;
                this.showChartModal(chartType);
            }
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    showExamples(category) {
        // This would open a modal with examples for the category
        console.log(`Showing examples for category: ${category}`);
        // Implementation for modal with examples
    }

    openWizard(category = null) {
        // Navigate to wizard page
        window.location.href = `pages/wizard.html${category ? `?category=${category}` : ''}`;
    }

    showChartModal(chartType) {
        const chartData = DataVizData.chartTypes[chartType];
        if (!chartData) return;

        // Create and show modal
        const modal = this.createModal(chartData);
        document.body.appendChild(modal);
        
        // Show the modal
        setTimeout(() => modal.classList.add('active'), 10);
        
        // Draw the chart
        const chartContainer = modal.querySelector('.chart-container');
        this.drawChart(chartType, chartData.example.data, chartContainer);
    }

    drawChart(chartType, data, container) {
        // Convert chart type names to function names
        const functionName = this.getChartFunctionName(chartType);
        
        if (this.charts[functionName]) {
            this.charts[functionName](data, container);
        } else {
            // Fallback: create a placeholder
            this.createChartPlaceholder(container, chartType);
        }
    }

    getChartFunctionName(chartType) {
        // Handle special cases and convert to camelCase
        const conversions = {
            'calendar_heatmap': 'drawCalendarHeatmap',
            'bar': 'drawBar',
            'line': 'drawLine',
            'pie': 'drawPie',
            'scatter': 'drawScatter',
            'waterfall': 'drawWaterfall',
            'sankey': 'drawSankey',
            'gauge': 'drawGauge',
            'network': 'drawNetwork',
            'histogram': 'drawBar', // Use bar chart for histogram
            'area': 'drawLine', // Use line chart for area
            'bubble': 'drawScatter' // Use scatter for bubble
        };
        
        return conversions[chartType] || `draw${this.capitalize(chartType)}`;
    }

    createChartPlaceholder(container, chartType) {
        container.innerHTML = '';
        const placeholder = document.createElement('div');
        placeholder.className = 'chart-placeholder';
        placeholder.innerHTML = `
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                min-height: 200px;
                color: var(--text-secondary);
                font-size: 1.1rem;
            ">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📊</div>
                <div>رسم ${chartType}</div>
                <div style="font-size: 0.9rem; margin-top: 0.5rem;">قريباً...</div>
            </div>
        `;
        container.appendChild(placeholder);
    }

    createModal(chartData) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        
        modal.innerHTML = `
            <div class="modal-content animate-scaleIn">
                <div class="modal-header">
                    <h2 class="modal-title">${chartData.name}</h2>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <div class="chart-example">
                        <h3>${chartData.example.title}</h3>
                        <div class="chart-container"></div>
                        
                        <div class="chart-info">
                            <div class="info-section">
                                <h4>📊 نوع البيانات</h4>
                                <p>${DataVizData.dataCategories[chartData.category]?.name}</p>
                            </div>
                            <div class="info-section">
                                <h4>🎯 متى نستخدمه</h4>
                                <p>${chartData.when_to_use}</p>
                            </div>
                        </div>
                        
                        <div class="business-insight">
                            <h4>💡 رؤية تجارية</h4>
                            <p>${chartData.description}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Close modal on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        return modal;
    }

    generateSampleData(chartType) {
        // Generate appropriate sample data for each chart type
        const sampleData = {
            bar: [
                ['Category', 'Value'],
                ['A', 30], ['B', 45], ['C', 35], ['D', 50]
            ],
            pie: [
                ['Category', 'Value'],
                ['A', 30], ['B', 25], ['C', 25], ['D', 20]
            ],
            line: [
                ['Month', 'Sales'],
                ['Jan', 100], ['Feb', 120], ['Mar', 140], ['Apr', 130]
            ],
            waterfall: [
                ['Item', 'Value'],
                ['Start', 100],
                ['Increase', 30],
                ['Decrease', -20],
                ['End', 110]
            ]
        };

        return sampleData[chartType] || sampleData.bar;
    }

    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Utility method to format numbers
    formatNumber(num, locale = 'ar-SA') {
        return new Intl.NumberFormat(locale).format(num);
    }

    // Utility method to format currency
    formatCurrency(num, currency = 'SAR', locale = 'ar-SA') {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: currency
        }).format(num);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dataVizPro = new DataVizPro();
    
    // Add stagger animation to grid items
    const gridItems = document.querySelectorAll('.data-types-grid .data-type-card');
    gridItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});

// Export for global access
window.DataVizPro = DataVizPro;