// --- 1. Tailwind Configuration ---
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'legal-gold': '#C5A059',
                'legal-dark': '#1A2333',
                'legal-blue': '#2C3E50',
                'legal-light': '#F8F9FA',
                'legal-grey': '#F3F4F6'
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['"Lato"', 'sans-serif'],
            }
        }
    }
};

// --- 2. Service Data ---
const servicesData = {
    'divorce': { title: 'Divorce & Family Law', desc: 'Compassionate representation for mutual consent and contested divorce, child custody, alimony, and restitution of conjugal rights.', docs: ['Marriage Certificate', 'Aadhar Card', 'Passport Photos', 'Address Proof', 'Asset Details'] },
    'criminal': { title: 'Criminal Defense', desc: 'Expert defense for bail (Anticipatory/Regular), FIR quashing, and trials for IPC offenses, NDPS, and white-collar crimes.', docs: ['Copy of FIR', 'Arrest Memo', 'ID Proof', 'Evidence', 'Vakalatnama'] },
    'property': { title: 'Property Disputes', desc: 'Resolution for land disputes, tenant eviction, partition suits, illegal possession, and RERA complaints.', docs: ['Title Deeds', 'Tax Receipts', 'EC', 'Site Plan', 'Legal Notices'] },
    'corporate': { title: 'Corporate & Commercial', desc: 'Advisory for startups, contract drafting, mergers, acquisitions, employment agreements, and regulatory compliance.', docs: ['Incorporation Cert', 'MOA/AOA', 'Board Resolutions', 'GST/PAN', 'Contracts'] },
    'civil': { title: 'Civil Litigation', desc: 'Recovery suits, breach of contract, injunctions, and specific performance suits.', docs: ['Invoices/Agreements', 'Bank Statements', 'Legal Notice', 'Correspondence', 'ID Proof'] },
    'cheque': { title: 'Cheque Bounce (138 NI)', desc: 'Specialized handling of Section 138 Negotiable Instruments Act cases for both complainants and accused.', docs: ['Original Cheque', 'Return Memo', 'Legal Notice', 'Postal Receipt', 'Complaint Draft'] },
    'cyber': { title: 'Cyber Crime', desc: 'Legal remedies for online fraud, data theft, hacking, identity theft, and social media harassment.', docs: ['Screenshots/URLs', 'Bank Transaction ID', 'Device Details', 'ID Proof', 'Police Complaint Copy'] },
    'consumer': { title: 'Consumer Protection', desc: 'Filing complaints in District, State, and National commissions for unfair trade practices and service deficiencies.', docs: ['Bills/Receipts', 'Warranty Card', 'Correspondence', 'Product Photos', 'Service Reports'] },
    'ipr': { title: 'Intellectual Property', desc: 'Registration and litigation for Trademarks, Copyrights, and Patents to protect your creative and business assets.', docs: ['Logo/Artwork', 'User Affidavit', 'Business Proof', 'Power of Attorney', 'Priority Documents'] }
};

let currentServiceId = '';

// --- 3. Animation Logic ---
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Observer for Fade Ups
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Trigger Counter Animation if it's a stat number
                if(entry.target.classList.contains('stat-number')) {
                    animateValue(entry.target, 0, parseInt(entry.target.getAttribute('data-target')), 2000);
                    observer.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll, .text-reveal, .stat-number').forEach(el => observer.observe(el));

    initTestimonialSlider();
});

// --- 4. Number Counter Animation ---
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start) + "+";
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// --- 5. Slider Logic ---
function initTestimonialSlider() {
    const track = document.querySelector('.slider-track');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    if (!track || !prevBtn || !nextBtn) return;

    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');

    function update() { track.style.transform = `translateX(-${currentSlide * 100}%)`; }
    nextBtn.addEventListener('click', () => { currentSlide = (currentSlide + 1) % slides.length; update(); });
    prevBtn.addEventListener('click', () => { currentSlide = (currentSlide - 1 + slides.length) % slides.length; update(); });
    
    // Auto play
    setInterval(() => { currentSlide = (currentSlide + 1) % slides.length; update(); }, 6000);
}

// --- 6. Modal & WhatsApp ---
window.openServiceModal = function(serviceKey) {
    const data = servicesData[serviceKey];
    if (!data) return;
    currentServiceId = serviceKey;
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-desc').innerText = data.desc;
    const docsList = document.getElementById('modal-docs');
    docsList.innerHTML = ''; 
    data.docs.forEach(doc => {
        const li = document.createElement('li');
        li.innerText = doc;
        docsList.appendChild(li);
    });
    document.getElementById('whatsapp-form').reset();
    document.getElementById('service-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
};

window.closeServiceModal = function() {
    document.getElementById('service-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
};

window.sendToWhatsApp = function(e) {
    e.preventDefault();
    const name = document.getElementById('wa-name').value;
    const phone = document.getElementById('wa-phone').value;
    const msg = document.getElementById('wa-msg').value;
    const service = servicesData[currentServiceId] ? servicesData[currentServiceId].title : 'General';
    const text = `*Enquiry via Website*\n*Type:* ${service}\n*Name:* ${name}\n*Phone:* ${phone}\n*Msg:* ${msg}`;
    window.open(`https://wa.me/9187888883017?text=${encodeURIComponent(text)}`, '_blank');
};

  function sendContactFormToWhatsApp(e) {
            e.preventDefault();
            const fname = document.getElementById('contact-fname').value;
            const lname = document.getElementById('contact-lname').value;
            const email = document.getElementById('contact-email').value;
            const matter = document.getElementById('contact-matter').value;
            const desc = document.getElementById('contact-desc').value;

            // Target Phone Number
            const lawyerPhone = "9187888883017"; 

            const text = `*New Website Contact Message*\n\n*Name:* ${fname} ${lname}\n*Email:* ${email}\n*Matter:* ${matter}\n*Description:* ${desc}`;
            
            window.open(`https://wa.me/${lawyerPhone}?text=${encodeURIComponent(text)}`, '_blank');
        }
    

// --- 7. Auto Scrolling Slider for Services ---


function initAutoSlider() {
            const slider = document.getElementById('service-slider');
            if (!slider) return;
            const originalContent = slider.innerHTML;
            slider.innerHTML += originalContent; 
            let scrollSpeed = 0.8;
            let stopSlide = false;
            slider.addEventListener('mouseenter', () => stopSlide = true);
            slider.addEventListener('mouseleave', () => stopSlide = false);
            slider.addEventListener('touchstart', () => stopSlide = true);
            slider.addEventListener('touchend', () => stopSlide = false);
            function step() {
                if (!stopSlide) {
                    slider.scrollLeft += scrollSpeed;
                    if (slider.scrollLeft >= (slider.scrollWidth / 2)) {
                        slider.scrollLeft = 0;
                    }
                }
                requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }
        window.addEventListener('DOMContentLoaded', initAutoSlider);







        
        const serviceData = {
            'Corporate Law': {
                description: "Corporate law governs the complex architecture of modern business. We provide expert advisory on everything from entity formation to mergers, acquisitions, and cross-border regulatory compliance. Our team ensures that your strategic business goals are met with absolute legal precision.",
                types: ["Company Registration", "M&A Advisory", "Corporate Compliance", "Venture Capital Deals", "Board Advisory", "Statutory Filings"],
                docs: ["Certificate of Incorporation", "MoA & AoA Drafts", "Board Resolution Copies", "Directorial KYC", "Business License"],
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
                phone: "+919876543210"
            },
            'Family Matters': {
                description: "Family law requires a delicate balance of human empathy and rigorous legal advocacy. We specialize in providing high-end representation for divorce, complex custody battles, and the protection of ancestral property rights, always maintaining the highest level of client confidentiality.",
                types: ["Mutual & Contested Divorce", "Child Custody Litigation", "Maintenance Claims", "Adoption & Guardianship", "Domestic Violence Redressal", "Estate Planning"],
                docs: ["Marriage Certificate", "Birth Certificates", "Address & Identity Proofs", "Income Certificates", "Photographic Evidence"],
                image: "https://images.unsplash.com/photo-1591115765373-520b7a2d7a59?auto=format&fit=crop&w=1920&q=80",
                phone: "+919876543210"
            },
            'Criminal Litigation': {
                description: "Protecting your liberty requires a robust defense system. We represent clients in significant criminal matters, including White Collar crimes, Cyber Law infractions, and Supreme Court appeals. Our methodology focuses on meticulous evidence scrutiny and strategic litigation.",
                types: ["Anticipatory Bail", "Trial Representation", "White Collar Defense", "Cyber Crime Redressal", "FIR Quashing", "Criminal Appeals"],
                docs: ["Copy of FIR", "Court Summons", "ID & Residency Proof", "Previous Case Orders", "Witness List"],
                image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80",
                phone: "+919876543210"
            },
            'Real Estate': {
                description: "Real Estate investments carry high stakes and legal complexities. Our property team provides absolute clarity through thorough title searches, registration support, and representation in RERA disputes, ensuring your property rights are never compromised.",
                types: ["Title Verification", "RERA Litigation", "Property Registration", "Lease & License Pacts", "Gift & Trust Deeds", "Boundary Disputes"],
                docs: ["Original Sale Deed", "Mother Deed / Parent Deed", "Encumbrance Certificate", "Property Tax Records", "Khata Certificate"],
                image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920&q=80",
                phone: "+919876543210"
            }
        
        };


function toggleChat() {
        const widget = document.getElementById('chatWidget');
        // Toggles the 'active' class on and off
        widget.classList.toggle('active');
    }


// --- 8. Handle URL Hash to Open Modal ---
function checkHashAndOpenModal() {
    const hash = window.location.hash.substring(1); // Remove the # symbol
    if (hash && servicesData[hash]) {
        openServiceModal(hash);
    }
}

// Check on page load
window.addEventListener('DOMContentLoaded', checkHashAndOpenModal);

// Check when hash changes (for single-page navigation)
window.addEventListener('hashchange', checkHashAndOpenModal);  



document.addEventListener('DOMContentLoaded', function() {
    // 1. Immediately show the 'about' section when the page loads
    // This fixes the issue where the page appears blank
    showPage('about'); 
});

// 2. Function to switch between pages (referenced by your HTML buttons)
function showPage(pageId) {
    // Select all elements with the class 'page-content'
    const allPages = document.querySelectorAll('.page-content');
    
    // Hide all pages by removing the 'active-page' class
    allPages.forEach(page => {
        page.classList.remove('active-page');
    });

    // Find the specific page we want to show
    const targetPage = document.getElementById(pageId);
    
    // If that page exists, add the class to make it visible
    if (targetPage) {
        targetPage.classList.add('active-page');
        
        // Optional: Scroll to top when switching views
        window.scrollTo(0, 0);
    } else {
        console.error(`Page with ID "${pageId}" not found in HTML.`);
    }
}