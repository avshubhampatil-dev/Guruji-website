const phoneNo = "919403325949"; // Formatted for WhatsApp (wa.me requires country code without +)

// Puja List Data (can be easily updated)
const pujas = [
    "श्री सत्यनारायण पूजा",
    "वास्तु शांती",
    "नवचंडी याग",
    "गृहप्रवेश पूजा",
    "रुद्राभिषेक",
    "महामृत्युंजय जाप",
    "विवाह संस्कार",
    "उपनयन (मुंज)",
    "शांत (उदक शांती)",
    "अन्नप्राशन",
    "नामकरण विधी",
    "नवग्रह शांती"
];

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    populatePujaList();
    
    // Set current date in forms using local timezone
    const date = new Date();
    const today = new Date(date.getTime() - (date.getTimezoneOffset() * 60000)).toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(input => {
        input.value = today;
    });
});

let isAnimating = false;

// Navigation Function
function navigate(targetScreenId) {
    if (isAnimating) return;
    
    const currentScreen = document.querySelector('.screen.active');
    const nextScreen = document.getElementById(targetScreenId);
    
    if (currentScreen && nextScreen && currentScreen !== nextScreen) {
        isAnimating = true;
        
        // Prepare next screen
        nextScreen.style.transform = 'translateX(100%)';
        nextScreen.style.opacity = '0';
        nextScreen.classList.add('active');
        
        // Trigger reflow
        void nextScreen.offsetWidth;
        
        // Transition current screen out
        currentScreen.style.transform = 'translateX(-20%)';
        currentScreen.style.opacity = '0';
        
        // Transition next screen in
        nextScreen.style.transform = 'translateX(0)';
        nextScreen.style.opacity = '1';
        
        setTimeout(() => {
            currentScreen.classList.remove('active');
            currentScreen.style.transform = '';
            currentScreen.style.opacity = '';
            isAnimating = false;
        }, 400); // Matches var(--transition-speed)
    }
}

// Populate Puja List
function populatePujaList() {
    const list = document.getElementById('puja-list');
    pujas.forEach(puja => {
        const li = document.createElement('li');
        li.textContent = puja;
        li.onclick = () => openPopup(puja);
        list.appendChild(li);
    });
}

// Popup Logic
let selectedPuja = "";

function openPopup(pujaName) {
    selectedPuja = pujaName;
    document.getElementById('popup-title').textContent = pujaName;
    document.getElementById('popup-overlay').classList.add('active');
}

function closePopup() {
    document.getElementById('popup-overlay').classList.remove('active');
    selectedPuja = "";
}

function bookPooja() {
    const message = `नमस्कार गुरुजी, मला '${selectedPuja}' बद्दल माहिती हवी आहे आणि बुकिंग करायचे आहे.`;
    const whatsappUrl = `https://wa.me/${phoneNo}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Form Logic
function submitForm(event, serviceName) {
    event.preventDefault();
    const form = event.target;
    
    const name = form.elements['name'] ? form.elements['name'].value : '';
    const dob = form.elements['dob'] ? form.elements['dob'].value : '';
    const tob = form.elements['tob'] ? form.elements['tob'].value : '';
    const pob = form.elements['pob'] ? form.elements['pob'].value : '';
    const questions = form.elements['questions'] ? form.elements['questions'].value : '';
    
    let message = `नमस्कार गुरुजी,\nमी  '${serviceName}' साठी माहिती पाठवत  आहे.\n\n`;
    message += `नाव: ${name}\n`;
    message += `जन्म तारीख: ${dob}\n`;
    message += `जन्म वेळ: ${tob}\n`;
    message += `जन्म स्थान: ${pob}\n`;
    
    if (questions) {
        message += `\nमाझे प्रश्न:\n${questions}\n`;
    }
    
    const whatsappUrl = `https://wa.me/${phoneNo}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

function submitGunaMilan(event) {
    event.preventDefault();
    
    // Groom
    const gName = document.getElementById('groom_name').value;
    const gDob = document.getElementById('groom_dob').value;
    const gTob = document.getElementById('groom_tob').value;
    const gPob = document.getElementById('groom_pob').value;
    
    // Bride
    const bName = document.getElementById('bride_name').value;
    const bDob = document.getElementById('bride_dob').value;
    const bTob = document.getElementById('bride_tob').value;
    const bPob = document.getElementById('bride_pob').value;
    
    let message = `नमस्कार गुरुजी,\nमी 'गुण मिलन' साठी माहिती पाठवत आहे.\n\n`;
    
    message += `*वर (Groom):*\n`;
    message += `नाव: ${gName}\n`;
    message += `जन्म तारीख: ${gDob}\n`;
    message += `जन्म वेळ: ${gTob}\n`;
    message += `जन्म स्थान: ${gPob}\n\n`;
    
    message += `*वधू (Bride):*\n`;
    message += `नाव: ${bName}\n`;
    message += `जन्म तारीख: ${bDob}\n`;
    message += `जन्म वेळ: ${bTob}\n`;
    message += `जन्म स्थान: ${bPob}\n`;
    
    const whatsappUrl = `https://wa.me/${phoneNo}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}
