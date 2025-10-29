// DataViz Pro - Data Configuration
const DataVizData = {
    // Chart Types with Enhanced Examples
    chartTypes: {
        // Basic Charts
        bar: {
            name: 'الأعمدة / Bar Chart',
            category: 'nominal',
            icon: '📊',
            description: 'مثالي لمقارنة القيم المختلفة',
            when_to_use: 'عند المقارنة بين فئات مختلفة',
            example: {
                title: 'أداء المبيعات حسب المنطقة',
                data: [
                    ['المنطقة', 'المبيعات (مليون ريال)'],
                    ['الرياض', 45],
                    ['جدة', 38],
                    ['الدمام', 29],
                    ['الطائف', 22]
                ]
            }
        },
        pie: {
            name: 'دائري / Pie Chart',
            category: 'nominal',
            icon: '🥧',
            description: 'لإظهار النسب من الكل',
            when_to_use: 'عند عرض التوزيع النسبي',
            example: {
                title: 'توزيع حصص السوق',
                data: [
                    ['الشركة', 'الحصة %'],
                    ['شركة أ', 35],
                    ['شركة ب', 25],
                    ['شركة ج', 20],
                    ['أخرى', 20]
                ]
            }
        },
        line: {
            name: 'خطي / Line Chart',
            category: 'timeseries',
            icon: '📈',
            description: 'لتتبع التغيرات عبر الزمن',
            when_to_use: 'لإظهار الاتجاهات والتطور',
            example: {
                title: 'نمو الإيرادات الشهرية',
                data: [
                    ['الشهر', 'الإيرادات'],
                    ['يناير', 100],
                    ['فبراير', 120],
                    ['مارس', 140],
                    ['أبريل', 130],
                    ['مايو', 160]
                ]
            }
        },
        histogram: {
            name: 'مدرج تكراري / Histogram',
            category: 'quantitative',
            icon: '📊',
            description: 'لإظهار توزيع البيانات المستمرة',
            when_to_use: 'لفهم نمط توزيع البيانات',
            example: {
                title: 'توزيع أعمار العملاء',
                data: {
                    ranges: ['18-25', '26-35', '36-45', '46-55', '56+'],
                    values: [150, 320, 280, 180, 70]
                }
            }
        },

        // Advanced Charts
        waterfall: {
            name: 'شلال / Waterfall Chart',
            category: 'quantitative',
            icon: '🌊',
            description: 'لإظهار التغيرات التراكمية',
            when_to_use: 'لتحليل أسباب التغيير في القيم',
            example: {
                title: 'تحليل تغيير الربح السنوي',
                data: [
                    ['البند', 'التأثير'],
                    ['الربح السابق', 1000],
                    ['زيادة المبيعات', 300],
                    ['تكاليف إضافية', -150],
                    ['توفير تشغيلي', 100],
                    ['الربح الحالي', 1250]
                ]
            }
        },
        sankey: {
            name: 'سانكي / Sankey Diagram',
            category: 'multivariate',
            icon: '🌊',
            description: 'لإظهار تدفق البيانات بين العقد',
            when_to_use: 'لعرض انتقال القيم بين مراحل',
            example: {
                title: 'تدفق الإيرادات عبر القنوات',
                data: [
                    ['المصدر', 'الوجهة', 'القيمة'],
                    ['التسويق الرقمي', 'المبيعات الداخلية', 400],
                    ['التسويق الرقمي', 'المبيعات الخارجية', 200],
                    ['العلاقات العامة', 'المبيعات الداخلية', 300],
                    ['الإحالات', 'المبيعات الخارجية', 150]
                ]
            }
        },
        gauge: {
            name: 'مقياس / Gauge Chart',
            category: 'quantitative',
            icon: '⏱️',
            description: 'لإظهار تقدم نحو هدف محدد',
            when_to_use: 'لمراقبة مؤشرات الأداء',
            example: {
                title: 'معدل تحقيق أهداف المبيعات',
                data: {
                    current: 75,
                    target: 100,
                    ranges: [
                        {min: 0, max: 50, color: '#ef4444', label: 'ضعيف'},
                        {min: 50, max: 80, color: '#f59e0b', label: 'مقبول'},
                        {min: 80, max: 100, color: '#10b981', label: 'ممتاز'}
                    ]
                }
            }
        },
        network: {
            name: 'شبكة / Network Graph',
            category: 'multivariate',
            icon: '🕸️',
            description: 'لإظهار العلاقات والاتصالات',
            when_to_use: 'لتحليل الشبكات والعلاقات',
            example: {
                title: 'شبكة علاقات العملاء',
                data: {
                    nodes: [
                        {id: 'عميل1', group: 'vip'},
                        {id: 'عميل2', group: 'regular'},
                        {id: 'عميل3', group: 'new'},
                        {id: 'منتج1', group: 'product'},
                        {id: 'منتج2', group: 'product'}
                    ],
                    links: [
                        {source: 'عميل1', target: 'منتج1', weight: 5},
                        {source: 'عميل1', target: 'منتج2', weight: 3},
                        {source: 'عميل2', target: 'منتج1', weight: 2}
                    ]
                }
            }
        },
        calendar_heatmap: {
            name: 'تقويم حراري / Calendar Heatmap',
            category: 'timeseries',
            icon: '🗓️',
            description: 'لإظهار الأنماط عبر التواريخ',
            when_to_use: 'لتحليل الأنماط اليومية والموسمية',
            example: {
                title: 'نشاط المبيعات اليومي',
                data: [
                    ['التاريخ', 'عدد المعاملات'],
                    ['2024-01-01', 45],
                    ['2024-01-02', 67],
                    ['2024-01-03', 23],
                    // المزيد من البيانات...
                ]
            }
        }
    },

    // Data Categories
    dataCategories: {
        nominal: {
            name: 'اسمية وترتيبية / Nominal & Ordinal',
            description: 'بيانات فئوية غير رقمية',
            icon: '🏷️',
            color: '#3b82f6',
            examples: ['أسماء المناطق', 'درجات التقييم', 'فئات المنتجات'],
            recommended_charts: ['bar', 'pie', 'donut', 'treemap']
        },
        quantitative: {
            name: 'كمية رقمية / Quantitative',
            description: 'بيانات رقمية قابلة للقياس',
            icon: '🔢',
            color: '#10b981',
            examples: ['المبيعات', 'الأرباح', 'عدد الموظفين'],
            recommended_charts: ['histogram', 'boxplot', 'scatter', 'waterfall', 'gauge']
        },
        timeseries: {
            name: 'سلاسل زمنية / Time Series',
            description: 'بيانات مرتبة زمنياً',
            icon: '📅',
            color: '#f59e0b',
            examples: ['المبيعات الشهرية', 'أسعار الأسهم', 'معدلات النمو'],
            recommended_charts: ['line', 'area', 'candlestick', 'calendar_heatmap']
        },
        multivariate: {
            name: 'متعددة المتغيرات / Multivariate',
            description: 'عدة متغيرات مترابطة',
            icon: '🔗',
            color: '#8b5cf6',
            examples: ['العلاقة بين السعر والجودة', 'تحليل العملاء متعدد الأبعاد'],
            recommended_charts: ['bubble', 'scatter', 'heatmap', 'radar', 'sankey', 'network']
        },
        hierarchical: {
            name: 'هرمية / Hierarchical',
            description: 'بيانات ذات هيكل هرمي',
            icon: '🌳',
            color: '#ef4444',
            examples: ['الهيكل التنظيمي', 'تصنيف المنتجات', 'الميزانية حسب الأقسام'],
            recommended_charts: ['treemap', 'sunburst', 'hierarchy']
        },
        geographical: {
            name: 'جغرافية / Geographical',
            description: 'بيانات مرتبطة بالمواقع',
            icon: '🗺️',
            color: '#06b6d4',
            examples: ['المبيعات حسب المدن', 'التوزيع الجغرافي للعملاء'],
            recommended_charts: ['choropleth', 'bubble_map', 'flow_map']
        }
    },

    // Common Mistakes in Data Visualization
    commonMistakes: [
        {
            mistake: 'استخدام الرسم الدائري لأكثر من 7 فئات',
            solution: 'استخدم الرسم العمودي أو جمع الفئات الصغيرة في "أخرى"',
            example: 'wrong_pie_too_many_categories',
            severity: 'high'
        },
        {
            mistake: 'عدم بدء المحور الصادي من الصفر',
            solution: 'ابدأ دائماً من الصفر لتجنب التضليل البصري',
            example: 'misleading_y_axis',
            severity: 'high'
        },
        {
            mistake: 'استخدام ألوان غير متاحة لعمى الألوان',
            solution: 'استخدم ألوان متباينة وأضف تسميات نصية',
            example: 'color_blind_unfriendly',
            severity: 'medium'
        },
        {
            mistake: 'إفراط في استخدام التأثيرات ثلاثية الأبعاد',
            solution: 'استخدم تصميم مسطح وواضح',
            example: 'excessive_3d_effects',
            severity: 'medium'
        },
        {
            mistake: 'عدم ترتيب البيانات منطقياً',
            solution: 'رتب البيانات حسب القيمة أو الأهمية',
            example: 'unsorted_data',
            severity: 'low'
        }
    ],

    // Best Practices
    bestPractices: [
        {
            category: 'اختيار الرسم',
            tips: [
                'اختر الرسم بناءً على نوع البيانات والهدف',
                'فكر في الجمهور المستهدف ومستوى خبرتهم',
                'ابدأ بأبسط رسم يوضح النقطة المطلوبة'
            ]
        },
        {
            category: 'التصميم البصري',
            tips: [
                'استخدم ألوان متسقة مع العلامة التجارية',
                'احرص على التباين الكافي للقراءة',
                'تجنب الفوضى البصرية والعناصر غير الضرورية'
            ]
        },
        {
            category: 'البيانات',
            tips: [
                'تأكد من دقة وحداثة البيانات',
                'أضف مصادر البيانات والتواريخ',
                'وضح أي افتراضات أو قيود في البيانات'
            ]
        },
        {
            category: 'إمكانية الوصول',
            tips: [
                'اختبر الرسوم مع مستخدمين من ذوي الاحتياجات الخاصة',
                'أضف نص بديل للرسوم',
                'استخدم ألوان وأنماط متنوعة للتمييز'
            ]
        }
    ],

    // Industry Templates
    industryTemplates: {
        banking: {
            name: 'البنوك والخدمات المالية',
            icon: '🏦',
            color: '#1e40af',
            charts: [
                {
                    type: 'waterfall',
                    title: 'تحليل تغيير صافي الربح',
                    description: 'تتبع العوامل المؤثرة على الربح'
                },
                {
                    type: 'gauge',
                    title: 'نسبة كفاية رأس المال',
                    description: 'مراقبة المتطلبات التنظيمية'
                },
                {
                    type: 'heatmap',
                    title: 'مخاطر المحفظة الائتمانية',
                    description: 'تحليل توزيع المخاطر'
                }
            ]
        },
        retail: {
            name: 'التجارة والتجزئة',
            icon: '🛍️',
            color: '#dc2626',
            charts: [
                {
                    type: 'calendar_heatmap',
                    title: 'أنماط المبيعات اليومية',
                    description: 'تحديد أوقات الذروة'
                },
                {
                    type: 'sankey',
                    title: 'رحلة العميل',
                    description: 'تتبع مسار الشراء'
                },
                {
                    type: 'treemap',
                    title: 'أداء فئات المنتجات',
                    description: 'تحليل مساهمة كل فئة'
                }
            ]
        },
        manufacturing: {
            name: 'التصنيع والإنتاج',
            icon: '🏭',
            color: '#059669',
            charts: [
                {
                    type: 'gauge',
                    title: 'كفاءة خط الإنتاج',
                    description: 'مراقبة الأداء التشغيلي'
                },
                {
                    type: 'histogram',
                    title: 'توزيع جودة المنتج',
                    description: 'مراقبة معايير الجودة'
                },
                {
                    type: 'network',
                    title: 'سلسلة التوريد',
                    description: 'تحليل علاقات الموردين'
                }
            ]
        },
        healthcare: {
            name: 'الرعاية الصحية',
            icon: '🏥',
            color: '#7c3aed',
            charts: [
                {
                    type: 'line',
                    title: 'معدلات الشفاء',
                    description: 'تتبع تحسن المرضى'
                },
                {
                    type: 'bubble',
                    title: 'فعالية العلاجات',
                    description: 'مقارنة النتائج والتكاليف'
                },
                {
                    type: 'heatmap',
                    title: 'توزيع الحالات الطبية',
                    description: 'تحليل الأنماط الجغرافية'
                }
            ]
        },
        education: {
            name: 'التعليم والتدريب',
            icon: '🎓',
            color: '#ea580c',
            charts: [
                {
                    type: 'histogram',
                    title: 'توزيع درجات الطلاب',
                    description: 'تحليل الأداء الأكاديمي'
                },
                {
                    type: 'radar',
                    title: 'ملف المهارات',
                    description: 'تقييم متعدد الأبعاد'
                },
                {
                    type: 'sunburst',
                    title: 'مسارات التخصص',
                    description: 'عرض هرمي للبرامج'
                }
            ]
        }
    },

    // Color Palettes
    colorPalettes: {
        corporate: {
            name: 'مؤسسي',
            colors: ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#dbeafe'],
            description: 'ألوان احترافية للعروض التقديمية'
        },
        vibrant: {
            name: 'حيوي',
            colors: ['#dc2626', '#ea580c', '#d97706', '#65a30d', '#059669'],
            description: 'ألوان زاهية للتقارير التفاعلية'
        },
        minimal: {
            name: 'بسيط',
            colors: ['#374151', '#6b7280', '#9ca3af', '#d1d5db', '#f3f4f6'],
            description: 'ألوان هادئة للتحليلات المفصلة'
        },
        accessible: {
            name: 'متاح',
            colors: ['#0369a1', '#dc2626', '#059669', '#ca8a04', '#7c2d12'],
            description: 'ألوان متاحة لعمى الألوان'
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DataVizData;
}