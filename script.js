document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('guideSeen') === 'true') {
        document.getElementById('userGuide').style.display = 'none';
        document.getElementById('mainHeader').style.display = 'block';
    } else {
        // Automatic guide tour
        setTimeout(() => autoGuideTour(), 1000);
    }
    // Fill default example on load
    document.getElementById('name').value = 'John Doe';
    document.getElementById('description').value = 'Experienced Software Engineer with 5+ years in full-stack development. Passionate about innovative solutions.';
    document.getElementById('email').value = 'john.doe@email.com';
    document.getElementById('phone').value = '+1 234 567 8900';
    document.getElementById('location').value = 'New York, NY';
    document.getElementById('nationality').value = 'American';
    document.getElementById('religion').value = 'Christian';
    document.getElementById('reference').value = 'Jane Smith, Manager at TechCorp - jane.smith@techcorp.com';
    document.getElementById('vision').value = 'To lead innovative tech teams and create impactful software solutions for the future.';

    // Add default experiences
    const experiences = document.getElementById('experiences');
    const exp1 = document.createElement('div');
    exp1.className = 'experience-entry';
    exp1.innerHTML = `<input type="text" class="exp-title" value="Senior Software Engineer">
        <input type="text" class="exp-company" value="TechCorp">
        <input type="text" class="exp-duration" value="2020 - Present">
        <textarea class="exp-desc" rows="2">Led development of scalable web apps using React and Node.js.</textarea>`;
    experiences.appendChild(exp1);

    const exp2 = document.createElement('div');
    exp2.className = 'experience-entry';
    exp2.innerHTML = `<input type="text" class="exp-title" value="Junior Developer">
        <input type="text" class="exp-company" value="Startup Inc">
        <input type="text" class="exp-duration" value="2018 - 2020">
        <textarea class="exp-desc" rows="2">Built APIs and frontend features.</textarea>`;
    experiences.appendChild(exp2);

    // Default educations
    const educations = document.getElementById('educations');
    const edu1 = document.createElement('div');
    edu1.className = 'education-entry';
    edu1.innerHTML = `<input type="text" class="edu-degree" value="BSc Computer Science">
        <input type="text" class="edu-institution" value="University of Technology">
        <input type="text" class="edu-duration" value="2014 - 2018">`;
    educations.appendChild(edu1);

    // Default languages
    const languages = document.getElementById('languages');
    const lang1 = document.createElement('div');
    lang1.className = 'language-entry';
    lang1.innerHTML = `<select class="lang-select"><option>English</option></select>
        <input type="text" class="lang-level" value="Native">`;
    languages.appendChild(lang1);

    const lang2 = document.createElement('div');
    lang2.className = 'language-entry';
    lang2.innerHTML = `<select class="lang-select"><option>Spanish</option></select>
        <input type="text" class="lang-level" value="Fluent">`;
    languages.appendChild(lang2);

    const cvForm = document.getElementById('cvForm');
    const previewBtn = document.getElementById('previewBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const previewSection = document.getElementById('previewSection');
    const cvPreview = document.getElementById('cvPreview');
    const photoInput = document.getElementById('photo');
    const photoPreview = document.getElementById('photoPreview');
    const addExperienceBtn = document.getElementById('addExperience');
    const addEducationBtn = document.getElementById('addEducation');
    const addLanguageBtn = document.getElementById('addLanguage');

    // Photo preview
    // Default photo
    const defaultPhoto = 'xamos logo.png';
    photoPreview.src = defaultPhoto;
    photoPreview.style.display = 'block';

    photoInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                photoPreview.src = e.target.result;
                photoPreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });

    // Add experience
    addExperienceBtn.addEventListener('click', function() {
        const experiences = document.getElementById('experiences');
        const entry = document.createElement('div');
        entry.className = 'experience-entry';
        entry.innerHTML = `
            <input type="text" placeholder="Job Title" class="exp-title">
            <input type="text" placeholder="Company" class="exp-company">
            <input type="text" placeholder="Duration (e.g., 2020 - Present)" class="exp-duration">
            <textarea placeholder="Description" class="exp-desc" rows="2"></textarea>
        `;
        experiences.appendChild(entry);
    });

    // Add education
    addEducationBtn.addEventListener('click', function() {
        const educations = document.getElementById('educations');
        const entry = document.createElement('div');
        entry.className = 'education-entry';
        entry.innerHTML = `
            <input type="text" placeholder="Degree" class="edu-degree">
            <input type="text" placeholder="Institution" class="edu-institution">
            <input type="text" placeholder="Duration (e.g., 2016 - 2020)" class="edu-duration">
        `;
        educations.appendChild(entry);
    });

    // Add language
    // Add reference
    const addReferenceBtn = document.getElementById('addReference');
    addReferenceBtn.addEventListener('click', function() {
        const refs = document.getElementById('references');
        const entry = document.createElement('div');
        entry.className = 'reference-entry';
        entry.innerHTML = `
            <input type="text" class="ref-name" placeholder="Name">
            <input type="text" class="ref-position" placeholder="Position">
            <input type="tel" class="ref-phone" placeholder="Phone">
            <input type="email" class="ref-email" placeholder="Email">
        `;
        refs.appendChild(entry);
    });

    addLanguageBtn.addEventListener('click', function() {
        const languages = document.getElementById('languages');
        const entry = document.createElement('div');
        entry.className = 'language-entry';
        entry.innerHTML = `
            <select class="lang-select">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
                <option>Arabic</option>
                <option>Chinese</option>
                <option>Hindi</option>
                <option>Other</option>
            </select>
            <input type="text" class="lang-level" placeholder="Level (e.g., Fluent)">
        `;
        languages.appendChild(entry);
    });

    // Preview CV
    previewBtn.addEventListener('click', function() {
        generatePreview();
        previewSection.style.display = 'block';
        downloadBtn.style.display = 'inline-block';
        document.getElementById('customizer').style.display = 'block';
        initCustomizer();
    });

    // Download PDF
    downloadBtn.addEventListener('click', function() {
        generatePDF();
    });

    function generatePreview() {
        // Default example if empty
        document.getElementById('name').value = document.getElementById('name').value || 'John Doe';
        document.getElementById('description').value = document.getElementById('description').value || 'Experienced Software Engineer with 5+ years in full-stack development. Passionate about innovative solutions.';
        document.getElementById('email').value = document.getElementById('email').value || 'john.doe@email.com';
        document.getElementById('phone').value = document.getElementById('phone').value || '+1 234 567 8900';
        document.getElementById('location').value = document.getElementById('location').value || 'New York, NY';
        document.getElementById('nationality').value = document.getElementById('nationality').value || 'American';
        document.getElementById('religion').value = document.getElementById('religion').value || 'Christian';
        document.getElementById('vision').value = document.getElementById('vision').value || 'To lead innovative tech teams and create impactful software solutions for the future.';

        const name = document.getElementById('name').value;
        const description = document.getElementById('description').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const location = document.getElementById('location').value;
        const nationality = document.getElementById('nationality').value;
        const religion = document.getElementById('religion').value;
        const vision = document.getElementById('vision').value;

        const name = document.getElementById('name').value;
        const description = document.getElementById('description').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const location = document.getElementById('location').value;
        const nationality = document.getElementById('nationality').value;
        const religion = document.getElementById('religion').value;
    let referencesHtml = '';
        document.querySelectorAll('.reference-entry').forEach(entry => {
            const name = entry.querySelector('.ref-name').value;
            const position = entry.querySelector('.ref-position').value;
            const phone = entry.querySelector('.ref-phone').value;
            const email = entry.querySelector('.ref-email').value;
            if (name) {
                referencesHtml += `
                    <div class="ref-item">
                        <div class="ref-name">${name}</div>
                        <div>${position}</div>
                        <div>${phone} | ${email}</div>
                    </div>
                `;
            }
        });
        const vision = document.getElementById('vision').value;

        let experiencesHtml = '';
        document.querySelectorAll('.experience-entry').forEach(entry => {
            const title = entry.querySelector('.exp-title').value;
            const company = entry.querySelector('.exp-company').value;
            const duration = entry.querySelector('.exp-duration').value;
            const desc = entry.querySelector('.exp-desc').value;
            if (title || company) {
                experiencesHtml += `
                    <div class="exp-item">
                        <div class="exp-title">${title}</div>
                        <div class="exp-company">${company}</div>
                        <div class="exp-duration">${duration}</div>
                        <div class="exp-desc">${desc}</div>
                    </div>
                `;
            }
        });

        let educationsHtml = '';
        document.querySelectorAll('.education-entry').forEach(entry => {
            const degree = entry.querySelector('.edu-degree').value;
            const institution = entry.querySelector('.edu-institution').value;
            const duration = entry.querySelector('.edu-duration').value;
            if (degree || institution) {
                educationsHtml += `
                    <div class="edu-item">
                        <div class="exp-title">${degree}</div>
                        <div>${institution}</div>
                        <div class="exp-duration">${duration}</div>
                    </div>
                `;
            }
        });

        let languagesHtml = '';
        document.querySelectorAll('.language-entry').forEach(entry => {
            const lang = entry.querySelector('.lang-select').value;
            const level = entry.querySelector('.lang-level').value;
            if (lang || level) {
                languagesHtml += `
                    <div class="lang-item">
                        <span>${lang} - ${level}</span>
                    </div>
                `;
            }
        });

        cvPreview.innerHTML = `
            <div class="cv-sidebar">
                <div class="cv-sidebar-left">
                    <div class="photo-container">
                        <img id="cvPhoto" src="${photoPreview.src || ''}" alt="Photo" style="display: ${photoPreview.style.display === 'none' ? 'none' : 'block'}">
                    </div>
                    <div class="personal-details">
                        ${email ? `<div>${email}</div>` : ''}
                        ${phone ? `<div>${phone}</div>` : ''}
                        ${location ? `<div>${location}</div>` : ''}
                        ${nationality ? `<div>Nationality: ${nationality}</div>` : ''}
                        ${religion ? `<div>Religion: ${religion}</div>` : ''}
                        ${languagesHtml ? `<div class="languages-list"><strong>Languages:</strong><div>${languagesHtml}</div></div>` : ''}
                        ${referencesHtml ? `<div class="references-list">
                            <strong>References:</strong>
                            ${referencesHtml}
                        </div>` : ''}
                    </div>
                    ${educationsHtml ? `
                    <div class="cv-section">
                        <h3>Education</h3>
                        ${educationsHtml}
                    </div>
                    ` : ''}
                </div>
                <div class="cv-sidebar-right">
                    <div class="cv-name">${name}</div>
                    <div class="cv-description">${description || 'Professional Summary'}</div>
                    
                    <div class="cv-section">
                        <h3>Experience</h3>
                        ${experiencesHtml}
                    </div>
                    
                    <div class="cv-section">
                        <h3>Vision</h3>
                        <div class="cv-vision">${vision || 'Your vision statement...'}</div>
                    </div>
                </div>
            </div>
        `;
        
        // Set initial CSS vars
        const vars = {
            '--sidebar-start': '#667eea',
            '--sidebar-end': '#764ba2',
            '--primary': '#667eea',
            '--text-primary': '#333',
            '--text-secondary': '#666',
            '--text-muted': '#888',
            '--text-dark': '#555',
            '--text-light': '#444',
            '--vision-bg': '#f8f9ff',
            '--vision-border': '#667eea',
            '--font-family': "'Segoe UI', sans-serif",
            '--font-size-main': '1rem',
            '--photo-shape': '50%'
        };
        Object.entries(vars).forEach(([key, value]) => cvPreview.style.setProperty(key, value));
    }

    function initCustomizer() {
        const cvPreview = document.getElementById('cvPreview');
        const selectedInfo = document.getElementById('selectedInfo');
        const targetedColor = document.getElementById('targetedColor');
        const targetedFont = document.getElementById('targetedFont');
        const targetedSize = document.getElementById('targetedSize') || null;
        const targetedBold = document.getElementById('targetedBold') || null;
        const targetedItalic = document.getElementById('targetedItalic') || null;
        let selectedElement = null;

        // Click to select
        let isDragging = false;
        let dragOffset = {x: 0, y: 0};
        
        // Select only - drag disabled
        cvPreview.addEventListener('click', function(e) {
            if (selectedElement) selectedElement.classList.remove('selected');
            selectedElement = e.target;
            selectedElement.classList.add('selected');
            selectedInfo.textContent = selectedElement.className || selectedElement.tagName;
            e.stopPropagation();
        }, true);

        // Targeted color
        targetedColor.addEventListener('input', function(e) {
            if (selectedElement) {
                selectedElement.style.color = e.target.value;
            }
        });

        // Targeted font
        targetedFont.addEventListener('change', function(e) {
            if (selectedElement) {
                selectedElement.style.fontFamily = e.target.value;
            }
        });

        // Targeted size
        if (targetedSize) {
            targetedSize.addEventListener('input', function(e) {
                if (selectedElement) {
                    selectedElement.style.fontSize = e.target.value + 'px';
                }
            });
        }

        // Bold
        if (targetedBold) {
            targetedBold.addEventListener('change', function(e) {
                if (selectedElement) {
                    selectedElement.style.fontWeight = e.target.checked ? 'bold' : 'normal';
                }
            });
        }

        // Italic
        if (targetedItalic) {
            targetedItalic.addEventListener('change', function(e) {
                if (selectedElement) {
                    selectedElement.style.fontStyle = e.target.checked ? 'italic' : 'normal';
                }
            });
        }

        // Existing customizer code...
        // CV Photo upload
        document.getElementById('cvPhotoUpload').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const cvPhoto = cvPreview.querySelector('#cvPhoto');
                    if (cvPhoto) {
                        cvPhoto.src = e.target.result;
                        cvPhoto.style.display = 'block';
                    }
                };
                reader.readAsDataURL(file);
            }
        });

        // Photo shape
        document.getElementById('photoShape').addEventListener('change', function(e) {
            cvPreview.style.setProperty('--photo-shape', e.target.value);
        });

        // Color pickers
        document.getElementById('sidebarStart').addEventListener('input', function(e) {
            cvPreview.style.setProperty('--sidebar-start', e.target.value);
        });
        document.getElementById('sidebarEnd').addEventListener('input', function(e) {
            cvPreview.style.setProperty('--sidebar-end', e.target.value);
        });
        document.getElementById('primaryColor').addEventListener('input', function(e) {
            cvPreview.style.setProperty('--primary', e.target.value);
        });
        document.getElementById('textPrimary').addEventListener('input', function(e) {
            cvPreview.style.setProperty('--text-primary', e.target.value);
        });

        // Font family
        document.getElementById('fontFamily').addEventListener('change', function(e) {
            cvPreview.style.setProperty('--font-family', e.target.value);
        });

        // Font size
        const fontSizeInput = document.getElementById('fontSize');
        const fontSizeValue = document.getElementById('fontSizeValue');
        fontSizeInput.addEventListener('input', function(e) {
            const size = e.target.value + 'px';
            cvPreview.style.setProperty('--font-size-main', size);
            fontSizeValue.textContent = size;
        });
    }

    function generatePDF() {
        const cvElement = document.getElementById('cvPreview');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');

        html2canvas(cvElement, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff'
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;

            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save('XAMOS_CV.pdf');
        });
    }
});
