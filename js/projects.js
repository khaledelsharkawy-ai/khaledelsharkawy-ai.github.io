const projectsData = [
    {
        id: 1,
        title: { en: "Clinic Manager AI", ar: "المدير الذكي للعيادات" },
        tagline: { en: "AI-Powered Clinic Management & Automation System", ar: "نظام ذكي لإدارة العيادات والأتمتة" },
        desc: { 
            en: "An intelligent clinic management platform designed to simplify appointment scheduling, patient management, communication, and administrative workflows. Designed as an AI-Powered Clinic Operating System combining management, WhatsApp communication, smart scheduling, and AI.",
            ar: "منصة ذكية لإدارة العيادات مصممة لتبسيط جدولة المواعيد، إدارة المرضى، التواصل، وسير العمل الإداري. صمم كنظام تشغيل مدعوم بالذكاء الاصطناعي يجمع بين الإدارة، التواصل عبر واتساب، الجدولة الذكية، والذكاء الاصطناعي."
        },
        features: {
            en: ["Appointment Management", "Smart Scheduling", "WhatsApp Integration", "Workflow Automation", "Patient Management", "Automated Reminders"],
            ar: ["إدارة المواعيد", "الجدولة الذكية", "دمج واتساب", "أتمتة سير العمل", "إدارة المرضى", "تذكيرات تلقائية"]
        },
        tech: ["Python", "Supabase", "AI Integrations", "Automation", "JS", "HTML/CSS"],
        categories: ["ai", "auto", "healthcare"],
        featured: true,
        visualType: "healthcare",
        github: "https://github.com/Khlaidelsharqawy/AI-Clinic-Manager"
    },
    {
        id: 2,
        title: { en: "Student OBS", ar: "نظام مراقبة الطلاب" },
        tagline: { en: "Intelligent Student Observation & Management System", ar: "نظام ذكي لمراقبة وإدارة الطلاب" },
        desc: {
            en: "A modern system designed for managing and monitoring students and academic activities. Acting as an advanced educational operating system, it lays the groundwork for predictive analytics and intelligent academic insights.",
            ar: "نظام حديث مصمم لإدارة ومراقبة الطلاب والأنشطة الأكاديمية. يعمل كنظام تشغيل تعليمي متقدم، ويضع الأساس للتحليلات التنبؤية والرؤى الأكاديمية الذكية."
        },
        features: {
            en: ["Student Profiles", "Attendance Management", "Performance Tracking", "Courses Management", "Role-Based Access", "Predictive Analytics"],
            ar: ["ملفات الطلاب", "إدارة الحضور", "تتبع الأداء", "إدارة الدورات", "الوصول القائم على الأدوار", "تحليلات تنبؤية"]
        },
        tech: ["Python", "Supabase", "Database Security", "JS"],
        categories: ["ai", "education"],
        featured: true,
        visualType: "education",
        github: "https://github.com/khaledelsharkawy-ai"
    },
    {
        id: 3,
        title: { en: "Face Mask Detection", ar: "اكتشاف أقنعة الوجه" },
        tagline: { en: "Deep Learning Classification", ar: "تصنيف التعلم العميق" },
        desc: {
            en: "A Deep Learning and Computer Vision project that classifies face images into 'With Mask' or 'Without Mask' using Convolutional Neural Networks.",
            ar: "مشروع تعلم عميق ورؤية حاسوبية يصنف صور الوجوه إلى 'بقناع' أو 'بدون قناع' باستخدام الشبكات العصبية التلافيفية."
        },
        features: {
            en: ["Face Image Classification", "Image Preprocessing", "CNN Model", "Real-Time Detection Potential"],
            ar: ["تصنيف صور الوجوه", "معالجة مسبقة للصور", "نموذج CNN", "إمكانية الاكتشاف في الوقت الفعلي"]
        },
        tech: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN", "NumPy"],
        categories: ["ai", "cv"],
        featured: false,
        visualType: "cv",
        github: "https://github.com/khaledelsharkawy-ai/face-mask-detection"
    },
    {
        id: 4,
        title: { en: "Security Optimization", ar: "تحسين الأمان" },
        tagline: { en: "Security Performance Analysis", ar: "تحليل أداء الأمان" },
        desc: {
            en: "A Python-based security analysis project that studies how increasing the number of users and data size affects security system performance and scalability.",
            ar: "مشروع تحليل أمني يعتمد على بايثون يدرس كيف يؤثر زيادة عدد المستخدمين وحجم البيانات على أداء نظام الأمان وقابلية التوسع."
        },
        features: {
            en: ["Performance Analysis", "Data Visualization", "Scalability Analysis", "Performance Comparison"],
            ar: ["تحليل الأداء", "تصور البيانات", "تحليل قابلية التوسع", "مقارنة الأداء"]
        },
        tech: ["Python", "Data Analysis", "Visualization", "Security Concepts"],
        categories: ["cyber"],
        featured: false,
        visualType: "cyber",
        github: "https://github.com/khaledelsharkawy-ai/Security-Optimization"
    },
    {
        id: 5,
        title: { en: "X-Ray Segmentation", ar: "تجزئة الأشعة السينية" },
        tagline: { en: "Medical Image Analysis & GUI", ar: "تحليل الصور الطبية وواجهة المستخدم" },
        desc: {
            en: "A deep learning project for segmenting X-Ray images. My primary role focused on developing the Graphical User Interface (GUI) and deploying the AI model for practical use.",
            ar: "مشروع تعلم عميق لتجزئة صور الأشعة السينية. ركز دوري الأساسي على تطوير واجهة المستخدم الرسومية (GUI) ونشر نموذج الذكاء الاصطناعي للاستخدام العملي."
        },
        features: {
            en: ["Medical Image Segmentation", "Model Deployment", "Graphical User Interface (GUI)", "Deep Learning Integration"],
            ar: ["تجزئة الصور الطبية", "نشر النماذج", "واجهة مستخدم رسومية (GUI)", "دمج التعلم العميق"]
        },
        tech: ["Python", "Deep Learning", "GUI Development", "Model Deployment"],
        categories: ["ai", "cv", "healthcare"],
        featured: false,
        visualType: "healthcare",
        github: "https://github.com/khaledelsharkawy-ai/X-Ray-Segmentation"
    }
];

function getVisualElements(type) {
    switch (type) {
        case "healthcare":
            return { icon: "fa-heartbeat", text: "Healthcare AI Infrastructure" };
        case "education":
            return { icon: "fa-user-graduate", text: "Academic Data Matrix" };
        case "cv":
            return { icon: "fa-camera-retro", text: "Neural Vision Model" };
        case "cyber":
            return { icon: "fa-shield-alt", text: "Security Architecture" };
        default:
            return { icon: "fa-network-wired", text: "AI System Architecture" };
    }
}

function renderProjects(lang = 'en', filter = 'all') {
    const container = document.querySelector('.projects-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    const filteredProjects = projectsData.filter(p => filter === 'all' || p.categories.includes(filter));
    
    filteredProjects.sort((a, b) => a.id - b.id);

    filteredProjects.forEach(p => {
        const isFeatured = p.featured ? 'featured-project' : 'regular-project';
        const pTitle = p.title[lang] || p.title.en;
        const pTagline = p.tagline[lang] || p.tagline.en;
        const pDesc = p.desc[lang] || p.desc.en;
        const pFeatures = p.features[lang] || p.features.en;
        
        const techHTML = p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');
        const featuresHTML = pFeatures.map(f => `<li><i class="fas fa-check accent"></i> ${f}</li>`).join('');
        
        const visual = getVisualElements(p.visualType);
        
        // Github button logic
        // Use global translations if available, else fallback
        let githubBtnText = "View on GitHub";
        if (typeof translations !== 'undefined' && translations[lang] && translations[lang].btn_github) {
            githubBtnText = translations[lang].btn_github;
        }

        let githubHTML = '';
        if (p.github) {
            githubHTML = `<a href="${p.github}" target="_blank" class="btn btn-outline github-btn"><i class="fab fa-github"></i> ${githubBtnText}</a>`;
        }
        
        let projectHTML = '';
        
        if (p.featured) {
            projectHTML = `
                <div class="project-card ${isFeatured}" data-aos="fade-up">
                    <div class="project-content">
                        <div class="project-header">
                            <span class="project-number">0${p.id}</span>
                            <span class="project-status">Main System</span>
                        </div>
                        <h3 class="project-title">${pTitle}</h3>
                        <h4 class="project-tagline">${pTagline}</h4>
                        <p class="project-desc">${pDesc}</p>
                        
                        <div class="project-details">
                            <ul class="feature-list">${featuresHTML}</ul>
                            <div class="tech-stack">${techHTML}</div>
                        </div>
                        ${githubHTML ? `<div class="project-actions" style="margin-top: 20px;">${githubHTML}</div>` : ''}
                    </div>
                    <div class="project-visual type-${p.visualType}">
                        <div class="mockup-placeholder">
                            <div class="mockup-inner">
                                <i class="fas ${visual.icon}"></i>
                                <span>${visual.text}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            projectHTML = `
                <div class="project-card ${isFeatured}" data-aos="fade-up">
                    <div class="project-header">
                        <span class="project-number">0${p.id}</span>
                        <div class="project-visual-small type-${p.visualType}"><i class="fas ${visual.icon}"></i></div>
                    </div>
                    <h3 class="project-title">${pTitle}</h3>
                    <h4 class="project-tagline">${pTagline}</h4>
                    <p class="project-desc">${pDesc}</p>
                    <div class="tech-stack">${techHTML}</div>
                    ${githubHTML ? `<div class="project-actions" style="margin-top: 25px;">${githubHTML}</div>` : ''}
                </div>
            `;
        }
        
        container.innerHTML += projectHTML;
    });
}
