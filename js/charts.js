// DataViz Pro - Advanced Chart Functions

class AdvancedCharts {
    constructor() {
        this.svgNS = 'http://www.w3.org/2000/svg';
        this.colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
    }

    // Basic Chart Types
    drawBar(data, container) {
        const w = 400, h = 300;
        const margin = {top: 40, right: 20, bottom: 60, left: 60};
        const chartW = w - margin.left - margin.right;
        const chartH = h - margin.top - margin.bottom;

        container.innerHTML = '';
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = data.title || 'رسم الأعمدة';
        svg.appendChild(title);

        const values = data.slice(1).map(d => d[1]);
        const labels = data.slice(1).map(d => d[0]);
        const maxValue = Math.max(...values);
        const barWidth = chartW / values.length * 0.8;
        const spacing = chartW / values.length;

        values.forEach((value, i) => {
            const barHeight = (value / maxValue) * chartH;
            const x = margin.left + i * spacing + (spacing - barWidth) / 2;
            const y = margin.top + chartH - barHeight;
            
            const rect = document.createElementNS(this.svgNS, 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', barWidth);
            rect.setAttribute('height', barHeight);
            rect.setAttribute('fill', this.colors[i % this.colors.length]);
            rect.setAttribute('rx', '4');
            svg.appendChild(rect);

            // Value labels
            const text = document.createElementNS(this.svgNS, 'text');
            text.setAttribute('x', x + barWidth/2);
            text.setAttribute('y', y - 5);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '12');
            text.setAttribute('fill', '#f8fafc');
            text.textContent = value;
            svg.appendChild(text);

            // Category labels
            const label = document.createElementNS(this.svgNS, 'text');
            label.setAttribute('x', x + barWidth/2);
            label.setAttribute('y', h - 10);
            label.setAttribute('text-anchor', 'middle');
            label.setAttribute('font-size', '10');
            label.setAttribute('fill', '#cbd5e1');
            label.textContent = labels[i];
            svg.appendChild(label);
        });
    }

    drawLine(data, container) {
        const w = 400, h = 300;
        const margin = {top: 40, right: 20, bottom: 60, left: 60};
        const chartW = w - margin.left - margin.right;
        const chartH = h - margin.top - margin.bottom;

        container.innerHTML = '';
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = data.title || 'رسم خطي';
        svg.appendChild(title);

        const values = data.slice(1).map(d => d[1]);
        const labels = data.slice(1).map(d => d[0]);
        const maxValue = Math.max(...values);
        const minValue = Math.min(...values);
        const range = maxValue - minValue;

        // Line path
        let pathData = '';
        values.forEach((value, i) => {
            const x = margin.left + (i * chartW / (values.length - 1));
            const y = margin.top + chartH - ((value - minValue) / range) * chartH;
            
            if (i === 0) {
                pathData += `M ${x} ${y}`;
            } else {
                pathData += ` L ${x} ${y}`;
            }
            
            // Points
            const circle = document.createElementNS(this.svgNS, 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', '4');
            circle.setAttribute('fill', this.colors[0]);
            circle.setAttribute('stroke', '#1e293b');
            circle.setAttribute('stroke-width', '2');
            svg.appendChild(circle);

            // Value labels
            const text = document.createElementNS(this.svgNS, 'text');
            text.setAttribute('x', x);
            text.setAttribute('y', y - 10);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '10');
            text.setAttribute('fill', '#f8fafc');
            text.textContent = value;
            svg.appendChild(text);
        });
        
        const path = document.createElementNS(this.svgNS, 'path');
        path.setAttribute('d', pathData);
        path.setAttribute('stroke', this.colors[0]);
        path.setAttribute('stroke-width', '3');
        path.setAttribute('fill', 'none');
        svg.appendChild(path);
    }

    drawPie(data, container) {
        const w = 400, h = 300;
        const radius = 80;
        const centerX = w / 2;
        const centerY = h / 2;

        container.innerHTML = '';
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = data.title || 'رسم دائري';
        svg.appendChild(title);

        const values = data.slice(1).map(d => d[1]);
        const labels = data.slice(1).map(d => d[0]);
        const total = values.reduce((sum, val) => sum + val, 0);
        
        let currentAngle = -Math.PI / 2; // Start from top

        values.forEach((value, i) => {
            const percentage = value / total;
            const angle = percentage * 2 * Math.PI;
            const endAngle = currentAngle + angle;
            
            const x1 = centerX + radius * Math.cos(currentAngle);
            const y1 = centerY + radius * Math.sin(currentAngle);
            const x2 = centerX + radius * Math.cos(endAngle);
            const y2 = centerY + radius * Math.sin(endAngle);
            
            const largeArcFlag = angle > Math.PI ? 1 : 0;
            
            const pathData = [
                `M ${centerX} ${centerY}`,
                `L ${x1} ${y1}`,
                `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                'Z'
            ].join(' ');
            
            const path = document.createElementNS(this.svgNS, 'path');
            path.setAttribute('d', pathData);
            path.setAttribute('fill', this.colors[i % this.colors.length]);
            path.setAttribute('stroke', '#1e293b');
            path.setAttribute('stroke-width', '2');
            svg.appendChild(path);

            // Labels
            const labelAngle = currentAngle + angle / 2;
            const labelRadius = radius + 30;
            const labelX = centerX + labelRadius * Math.cos(labelAngle);
            const labelY = centerY + labelRadius * Math.sin(labelAngle);
            
            const label = document.createElementNS(this.svgNS, 'text');
            label.setAttribute('x', labelX);
            label.setAttribute('y', labelY);
            label.setAttribute('text-anchor', 'middle');
            label.setAttribute('font-size', '10');
            label.setAttribute('fill', '#f8fafc');
            label.textContent = `${labels[i]} (${Math.round(percentage * 100)}%)`;
            svg.appendChild(label);
            
            currentAngle = endAngle;
        });
    }

    drawScatter(data, container) {
        const w = 400, h = 300;
        const margin = {top: 40, right: 20, bottom: 60, left: 60};
        const chartW = w - margin.left - margin.right;
        const chartH = h - margin.top - margin.bottom;

        container.innerHTML = '';
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = data.title || 'رسم تشتت';
        svg.appendChild(title);

        const points = data.slice(1);
        const xValues = points.map(d => d[1]);
        const yValues = points.map(d => d[2]);
        const maxX = Math.max(...xValues);
        const maxY = Math.max(...yValues);
        const minX = Math.min(...xValues);
        const minY = Math.min(...yValues);

        points.forEach((point, i) => {
            const x = margin.left + ((point[1] - minX) / (maxX - minX)) * chartW;
            const y = margin.top + chartH - ((point[2] - minY) / (maxY - minY)) * chartH;
            
            const circle = document.createElementNS(this.svgNS, 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', '6');
            circle.setAttribute('fill', this.colors[i % this.colors.length]);
            circle.setAttribute('stroke', '#1e293b');
            circle.setAttribute('stroke-width', '2');
            circle.setAttribute('opacity', '0.8');
            svg.appendChild(circle);
        });
    }

    // Waterfall Chart
    drawWaterfall(data, container) {
        const w = 400, h = 300;
        const margin = {top: 40, right: 20, bottom: 60, left: 60};
        const chartW = w - margin.left - margin.right;
        const chartH = h - margin.top - margin.bottom;

        container.innerHTML = '';
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'تحليل الشلال - تغيير الأرباح';
        svg.appendChild(title);

        // Process data
        let cumulative = 0;
        const processedData = data.slice(1).map((item, index) => {
            const value = item[1];
            const start = cumulative;
            
            if (index === 0 || index === data.length - 2) {
                // First and last are absolute values
                cumulative = value;
                return {
                    label: item[0],
                    value: value,
                    start: 0,
                    end: value,
                    type: index === 0 ? 'start' : 'end'
                };
            } else {
                // Middle values are changes
                cumulative += value;
                return {
                    label: item[0],
                    value: value,
                    start: start,
                    end: cumulative,
                    type: value >= 0 ? 'positive' : 'negative'
                };
            }
        });

        const maxValue = Math.max(...processedData.map(d => Math.max(d.start, d.end)));
        const minValue = Math.min(...processedData.map(d => Math.min(d.start, d.end)));
        const scale = chartH / (maxValue - minValue);

        // Draw bars
        processedData.forEach((d, i) => {
            const x = margin.left + (i * chartW / processedData.length) + 10;
            const barWidth = (chartW / processedData.length) - 20;
            
            let barHeight, barY, barColor;
            
            if (d.type === 'start' || d.type === 'end') {
                barHeight = Math.abs(d.value - minValue) * scale;
                barY = margin.top + chartH - barHeight;
                barColor = d.type === 'start' ? '#6b7280' : '#059669';
            } else {
                barHeight = Math.abs(d.value) * scale;
                if (d.type === 'positive') {
                    barY = margin.top + chartH - (d.end - minValue) * scale;
                    barColor = '#10b981';
                } else {
                    barY = margin.top + chartH - (d.start - minValue) * scale;
                    barColor = '#ef4444';
                }
            }

            // Bar
            const rect = document.createElementNS(this.svgNS, 'rect');
            rect.setAttribute('x', x);
            rect.setAttribute('y', barY);
            rect.setAttribute('width', barWidth);
            rect.setAttribute('height', barHeight);
            rect.setAttribute('fill', barColor);
            rect.setAttribute('stroke', 'white');
            rect.setAttribute('stroke-width', '1');
            svg.appendChild(rect);

            // Value label
            const valueText = document.createElementNS(this.svgNS, 'text');
            valueText.setAttribute('x', x + barWidth/2);
            valueText.setAttribute('y', barY - 5);
            valueText.setAttribute('text-anchor', 'middle');
            valueText.setAttribute('font-size', '12');
            valueText.setAttribute('fill', '#f8fafc');
            valueText.textContent = d.value > 0 ? `+${d.value}` : d.value;
            svg.appendChild(valueText);

            // Label
            const labelText = document.createElementNS(this.svgNS, 'text');
            labelText.setAttribute('x', x + barWidth/2);
            labelText.setAttribute('y', margin.top + chartH + 20);
            labelText.setAttribute('text-anchor', 'middle');
            labelText.setAttribute('font-size', '10');
            labelText.setAttribute('fill', '#cbd5e1');
            labelText.textContent = d.label.slice(0, 10);
            svg.appendChild(labelText);

            // Connecting lines
            if (i > 0 && d.type !== 'start' && d.type !== 'end') {
                const prevX = margin.left + ((i-1) * chartW / processedData.length) + 10 + barWidth;
                const currX = x;
                const lineY = margin.top + chartH - (d.start - minValue) * scale;

                const line = document.createElementNS(this.svgNS, 'line');
                line.setAttribute('x1', prevX);
                line.setAttribute('y1', lineY);
                line.setAttribute('x2', currX);
                line.setAttribute('y2', lineY);
                line.setAttribute('stroke', '#64748b');
                line.setAttribute('stroke-width', '2');
                line.setAttribute('stroke-dasharray', '3,3');
                svg.appendChild(line);
            }
        });
    }

    // Sankey Diagram (Simplified)
    drawSankey(data, container) {
        const w = 400, h = 300;
        container.innerHTML = '';
        
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مخطط سانكي - تدفق الإيرادات';
        svg.appendChild(title);

        // Simplified Sankey representation
        const nodes = [
            {id: 'تسويق رقمي', x: 50, y: 80, value: 600},
            {id: 'علاقات عامة', x: 50, y: 150, value: 300},
            {id: 'إحالات', x: 50, y: 220, value: 150},
            {id: 'مبيعات داخلية', x: 300, y: 100, value: 700},
            {id: 'مبيعات خارجية', x: 300, y: 200, value: 350}
        ];

        const flows = [
            {from: 0, to: 3, value: 400},
            {from: 0, to: 4, value: 200},
            {from: 1, to: 3, value: 300},
            {from: 2, to: 4, value: 150}
        ];

        // Draw nodes
        nodes.forEach((node, i) => {
            const rect = document.createElementNS(this.svgNS, 'rect');
            rect.setAttribute('x', node.x);
            rect.setAttribute('y', node.y);
            rect.setAttribute('width', 80);
            rect.setAttribute('height', node.value / 10);
            rect.setAttribute('fill', this.colors[i % this.colors.length]);
            rect.setAttribute('rx', '4');
            svg.appendChild(rect);

            const text = document.createElementNS(this.svgNS, 'text');
            text.setAttribute('x', node.x + 40);
            text.setAttribute('y', node.y - 5);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '10');
            text.setAttribute('fill', '#f8fafc');
            text.textContent = node.id;
            svg.appendChild(text);
        });

        // Draw flows
        flows.forEach(flow => {
            const from = nodes[flow.from];
            const to = nodes[flow.to];
            
            const path = document.createElementNS(this.svgNS, 'path');
            const pathData = `M ${from.x + 80} ${from.y + from.value/20} 
                             C ${from.x + 150} ${from.y + from.value/20} 
                               ${to.x - 50} ${to.y + to.value/20} 
                               ${to.x} ${to.y + to.value/20}`;
            
            path.setAttribute('d', pathData);
            path.setAttribute('stroke', this.colors[flow.from]);
            path.setAttribute('stroke-width', flow.value / 20);
            path.setAttribute('fill', 'none');
            path.setAttribute('opacity', '0.6');
            svg.appendChild(path);
        });
    }

    // Gauge Chart
    drawGauge(data, container) {
        const w = 400, h = 300;
        const centerX = w / 2;
        const centerY = h - 50;
        const radius = 100;

        container.innerHTML = '';
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'مقياس الأداء - تحقيق الأهداف';
        svg.appendChild(title);

        // Background arc
        const bgArc = document.createElementNS(this.svgNS, 'path');
        const bgPath = this.createArcPath(centerX, centerY, radius, -180, 0);
        bgArc.setAttribute('d', bgPath);
        bgArc.setAttribute('stroke', '#374151');
        bgArc.setAttribute('stroke-width', '20');
        bgArc.setAttribute('fill', 'none');
        svg.appendChild(bgArc);

        // Value arc
        const percentage = data.current / data.target;
        const angle = -180 + (percentage * 180);
        const valueArc = document.createElementNS(this.svgNS, 'path');
        const valuePath = this.createArcPath(centerX, centerY, radius, -180, angle);
        valueArc.setAttribute('d', valuePath);
        valueArc.setAttribute('stroke', percentage > 0.8 ? '#10b981' : percentage > 0.5 ? '#f59e0b' : '#ef4444');
        valueArc.setAttribute('stroke-width', '20');
        valueArc.setAttribute('fill', 'none');
        valueArc.setAttribute('stroke-linecap', 'round');
        svg.appendChild(valueArc);

        // Center value
        const valueText = document.createElementNS(this.svgNS, 'text');
        valueText.setAttribute('x', centerX);
        valueText.setAttribute('y', centerY - 10);
        valueText.setAttribute('text-anchor', 'middle');
        valueText.setAttribute('font-size', '32');
        valueText.setAttribute('font-weight', 'bold');
        valueText.setAttribute('fill', '#f8fafc');
        valueText.textContent = `${Math.round(percentage * 100)}%`;
        svg.appendChild(valueText);

        // Labels
        const labelText = document.createElementNS(this.svgNS, 'text');
        labelText.setAttribute('x', centerX);
        labelText.setAttribute('y', centerY + 15);
        labelText.setAttribute('text-anchor', 'middle');
        labelText.setAttribute('font-size', '14');
        labelText.setAttribute('fill', '#cbd5e1');
        labelText.textContent = 'من الهدف المحدد';
        svg.appendChild(labelText);
    }

    // Network Graph (Simplified)
    drawNetwork(data, container) {
        const w = 400, h = 300;
        container.innerHTML = '';
        
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 25);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'شبكة العلاقات';
        svg.appendChild(title);

        // Sample network data
        const nodes = [
            {id: 'مركز', x: 200, y: 150, size: 30, color: '#3b82f6'},
            {id: 'عقدة 1', x: 120, y: 100, size: 20, color: '#10b981'},
            {id: 'عقدة 2', x: 280, y: 100, size: 20, color: '#10b981'},
            {id: 'عقدة 3', x: 120, y: 200, size: 15, color: '#f59e0b'},
            {id: 'عقدة 4', x: 280, y: 200, size: 15, color: '#f59e0b'},
            {id: 'عقدة 5', x: 200, y: 250, size: 10, color: '#ef4444'}
        ];

        const links = [
            {from: 0, to: 1, weight: 3},
            {from: 0, to: 2, weight: 2},
            {from: 0, to: 3, weight: 2},
            {from: 0, to: 4, weight: 1},
            {from: 1, to: 3, weight: 1},
            {from: 2, to: 4, weight: 1},
            {from: 3, to: 5, weight: 1},
            {from: 4, to: 5, weight: 1}
        ];

        // Draw links
        links.forEach(link => {
            const from = nodes[link.from];
            const to = nodes[link.to];
            
            const line = document.createElementNS(this.svgNS, 'line');
            line.setAttribute('x1', from.x);
            line.setAttribute('y1', from.y);
            line.setAttribute('x2', to.x);
            line.setAttribute('y2', to.y);
            line.setAttribute('stroke', '#64748b');
            line.setAttribute('stroke-width', link.weight);
            line.setAttribute('opacity', '0.6');
            svg.appendChild(line);
        });

        // Draw nodes
        nodes.forEach(node => {
            const circle = document.createElementNS(this.svgNS, 'circle');
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            circle.setAttribute('r', node.size);
            circle.setAttribute('fill', node.color);
            circle.setAttribute('stroke', 'white');
            circle.setAttribute('stroke-width', '2');
            svg.appendChild(circle);

            const text = document.createElementNS(this.svgNS, 'text');
            text.setAttribute('x', node.x);
            text.setAttribute('y', node.y + node.size + 15);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '10');
            text.setAttribute('fill', '#f8fafc');
            text.textContent = node.id;
            svg.appendChild(text);
        });
    }

    // Calendar Heatmap
    drawCalendarHeatmap(data, container) {
        const w = 400, h = 200;
        container.innerHTML = '';
        
        const svg = document.createElementNS(this.svgNS, 'svg');
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        container.appendChild(svg);

        // Title
        const title = document.createElementNS(this.svgNS, 'text');
        title.setAttribute('x', w/2);
        title.setAttribute('y', 20);
        title.setAttribute('text-anchor', 'middle');
        title.setAttribute('font-size', '16');
        title.setAttribute('font-weight', 'bold');
        title.setAttribute('fill', '#f8fafc');
        title.textContent = 'التقويم الحراري - نشاط المبيعات';
        svg.appendChild(title);

        // Generate sample calendar data
        const cellSize = 15;
        const startX = 20;
        const startY = 40;
        const weeks = 20;
        const days = 7;

        for (let week = 0; week < weeks; week++) {
            for (let day = 0; day < days; day++) {
                const intensity = Math.random();
                const x = startX + week * (cellSize + 1);
                const y = startY + day * (cellSize + 1);
                
                const rect = document.createElementNS(this.svgNS, 'rect');
                rect.setAttribute('x', x);
                rect.setAttribute('y', y);
                rect.setAttribute('width', cellSize);
                rect.setAttribute('height', cellSize);
                rect.setAttribute('fill', this.getHeatmapColor(intensity));
                rect.setAttribute('stroke', '#374151');
                rect.setAttribute('stroke-width', '1');
                rect.setAttribute('rx', '2');
                svg.appendChild(rect);
            }
        }

        // Legend
        const legendY = startY + days * (cellSize + 1) + 20;
        const legendLabels = ['قليل', 'متوسط', 'كثير'];
        
        for (let i = 0; i < 5; i++) {
            const rect = document.createElementNS(this.svgNS, 'rect');
            rect.setAttribute('x', startX + i * (cellSize + 2));
            rect.setAttribute('y', legendY);
            rect.setAttribute('width', cellSize);
            rect.setAttribute('height', cellSize);
            rect.setAttribute('fill', this.getHeatmapColor(i / 4));
            rect.setAttribute('rx', '2');
            svg.appendChild(rect);
        }

        const legendText = document.createElementNS(this.svgNS, 'text');
        legendText.setAttribute('x', startX + 6 * cellSize);
        legendText.setAttribute('y', legendY + 10);
        legendText.setAttribute('font-size', '12');
        legendText.setAttribute('fill', '#cbd5e1');
        legendText.textContent = 'مستوى النشاط';
        svg.appendChild(legendText);
    }

    // Helper methods
    createArcPath(centerX, centerY, radius, startAngle, endAngle) {
        const start = this.polarToCartesian(centerX, centerY, radius, endAngle);
        const end = this.polarToCartesian(centerX, centerY, radius, startAngle);
        const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
        return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
    }

    polarToCartesian(centerX, centerY, radius, angleInDegrees) {
        const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
        return {
            x: centerX + (radius * Math.cos(angleInRadians)),
            y: centerY + (radius * Math.sin(angleInRadians))
        };
    }

    getHeatmapColor(intensity) {
        const colors = ['#0f172a', '#1e293b', '#334155', '#475569', '#64748b'];
        const index = Math.floor(intensity * (colors.length - 1));
        return colors[index];
    }
}

// Export the class
window.AdvancedCharts = AdvancedCharts;