/* ==========================================================================
   INTERACTIVE LOGIC & STEPPER - BRENDO COSTA CELL
   ========================================================================== */

// --- DATA: Brand Models Database ---
const modelsDb = {
    apple: [
        { name: "iPhone 11", tier: "standard" },
        { name: "iPhone 11 Pro / Max", tier: "premium" },
        { name: "iPhone 12", tier: "standard" },
        { name: "iPhone 12 Pro / Max", tier: "premium" },
        { name: "iPhone 13", tier: "standard" },
        { name: "iPhone 13 Pro / Max", tier: "premium" },
        { name: "iPhone 14", tier: "premium" },
        { name: "iPhone 14 Pro / Max", tier: "premium" },
        { name: "iPhone 15", tier: "premium" },
        { name: "iPhone 15 Pro / Max", tier: "premium" }
    ],
    samsung: [
        { name: "Galaxy S21 / S21+", tier: "premium" },
        { name: "Galaxy S21 Ultra", tier: "premium" },
        { name: "Galaxy S22 / S22+", tier: "premium" },
        { name: "Galaxy S22 Ultra", tier: "premium" },
        { name: "Galaxy S23 / S23+", tier: "premium" },
        { name: "Galaxy S23 Ultra", tier: "premium" },
        { name: "Galaxy S24 / S24+", tier: "premium" },
        { name: "Galaxy S24 Ultra", tier: "premium" },
        { name: "Galaxy A54 5G", tier: "standard" },
        { name: "Galaxy A55 5G", tier: "standard" },
        { name: "Galaxy A34 / A35", tier: "entry" }
    ],
    xiaomi: [
        { name: "Redmi Note 12", tier: "entry" },
        { name: "Redmi Note 13 / Pro", tier: "standard" },
        { name: "Poco X5 / Pro", tier: "standard" },
        { name: "Poco X6 / Pro", tier: "standard" },
        { name: "Xiaomi 13 Lite", tier: "standard" },
        { name: "Xiaomi 13 / 14 Pro", tier: "premium" }
    ],
    outros: [
        { name: "Motorola Edge 40 / 50", tier: "premium" },
        { name: "Moto G84 5G", tier: "entry" },
        { name: "Outro Modelo Motorola", tier: "standard" },
        { name: "Outro Modelo Android", tier: "standard" }
    ]
};

// --- DATA: Issue Estimator Rules ---
const issueEstimates = {
    tela: {
        label: "Troca de Tela",
        time: "45 a 90 minutos",
        warranty: "6 Meses a 1 Ano",
        prices: {
            premium: "R$ 790 - R$ 1.690",
            standard: "R$ 380 - R$ 680",
            entry: "R$ 220 - R$ 340"
        }
    },
    placa: {
        label: "Reparo de Placa",
        time: "1 a 3 dias úteis",
        warranty: "90 Dias (Garantia Placa)",
        prices: {
            premium: "R$ 490 - R$ 980",
            standard: "R$ 300 - R$ 550",
            entry: "R$ 220 - R$ 380"
        }
    },
    bateria: {
        label: "Troca de Bateria",
        time: "30 a 60 minutos",
        warranty: "6 Meses (Célula Premium)",
        prices: {
            premium: "R$ 280 - R$ 490",
            standard: "R$ 180 - R$ 280",
            entry: "R$ 130 - R$ 180"
        }
    },
    desoxidacao: {
        label: "Desoxidação Química",
        time: "24 a 48 horas (Secagem + Testes)",
        warranty: "Análise Pós-Banho",
        prices: {
            premium: "R$ 250 - R$ 450",
            standard: "R$ 180 - R$ 300",
            entry: "R$ 150 - R$ 220"
        }
    },
    desbloqueio: {
        label: "Desbloqueio (iCloud/Google)",
        time: "2 a 24 horas",
        warranty: "Serviço Definitivo",
        prices: {
            premium: "R$ 350 - R$ 690",
            standard: "R$ 200 - R$ 350",
            entry: "R$ 150 - R$ 250"
        }
    }
};

// --- SIMULATOR STATE ---
let simState = {
    step: 1,
    brand: null,
    model: null,
    issue: null,
    delivery: "loja"
};

// --- ELEMENTS CACHE ---
const brandOptions = document.getElementById("brandOptions");
const modelOptions = document.getElementById("modelOptions");
const issueOptions = document.getElementById("issueOptions");
const modelSearchInput = document.getElementById("modelSearchInput");

const steps = {
    1: document.getElementById("step1"),
    2: document.getElementById("step2"),
    3: document.getElementById("step3"),
    4: document.getElementById("step4")
};

// --- WHATSAPP UTILS ---
const WHATSAPP_NUMBER = "5521966778118";

// --- NAVIGATION & DRAWER ---
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");

function toggleDrawer() {
    mobileDrawer.classList.toggle("open");
    drawerOverlay.classList.toggle("open");
    
    // Toggle active menu burger icon bars
    const bars = document.querySelectorAll(".mobile-menu-toggle .bar");
    if (mobileDrawer.classList.contains("open")) {
        bars[0].style.transform = "rotate(45deg) translate(5px, 6px)";
        bars[1].style.opacity = "0";
        bars[2].style.transform = "rotate(-45deg) translate(5px, -6px)";
    } else {
        bars[0].style.transform = "none";
        bars[1].style.opacity = "1";
        bars[2].style.transform = "none";
    }
}

if (menuToggle) {
    menuToggle.addEventListener("click", toggleDrawer);
}

// Close drawer on clicking overlay
if (drawerOverlay) {
    drawerOverlay.addEventListener("click", toggleDrawer);
}

// --- ACTIVE NAVIGATION LINK ON SCROLL ---
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 120)) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

// --- SOS EMERGENCY MODAL LOGIC ---
const sosModal = document.getElementById("sosModal");

function openSosModal() {
    sosModal.classList.add("open");
    document.body.style.overflow = "hidden"; // disable scrolling
}

function closeSosModal() {
    sosModal.classList.remove("open");
    document.body.style.overflow = ""; // enable scrolling
}

// Close modal when clicking outside content card
if (sosModal) {
    sosModal.addEventListener("click", (e) => {
        if (e.target === sosModal) {
            closeSosModal();
        }
    });
}

// --- INTERACTIVE SIMULATOR SYSTEM ---

// Event Listeners for Step 1: Brands
if (brandOptions) {
    brandOptions.addEventListener("click", (e) => {
        const button = e.target.closest("button");
        if (!button) return;
        
        simState.brand = button.dataset.brand;
        
        // Visual selection state
        document.querySelectorAll("#brandOptions .option-btn").forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");
        
        // Load and populate Step 2 Models
        populateModels(simState.brand);
        goToStep(2);
    });
}

// Populate Step 2 Models List based on brand selection
function populateModels(brand) {
    modelOptions.innerHTML = "";
    modelSearchInput.value = ""; // Clear search
    
    const models = modelsDb[brand] || [];
    
    models.forEach(model => {
        const btn = document.createElement("button");
        btn.className = "list-item-btn";
        btn.dataset.name = model.name;
        btn.dataset.tier = model.tier;
        btn.innerHTML = `<span>${model.name}</span>`;
        
        btn.addEventListener("click", () => {
            simState.model = {
                name: model.name,
                tier: model.tier
            };
            
            // Visual selection state
            document.querySelectorAll("#modelOptions .list-item-btn").forEach(item => item.classList.remove("selected"));
            btn.classList.add("selected");
            
            goToStep(3);
        });
        
        modelOptions.appendChild(btn);
    });
}

// Filter Models in search input
function filterModels() {
    const query = modelSearchInput.value.toLowerCase();
    const items = modelOptions.querySelectorAll(".list-item-btn");
    
    items.forEach(item => {
        const name = item.dataset.name.toLowerCase();
        if (name.includes(query)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
}

// Event Listeners for Step 3: Issues
if (issueOptions) {
    issueOptions.addEventListener("click", (e) => {
        const button = e.target.closest("button");
        if (!button) return;
        
        simState.issue = button.dataset.issue;
        
        // Visual selection state
        document.querySelectorAll("#issueOptions .option-btn").forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");
        
        calculateResult();
        goToStep(4);
    });
}

// Calculate price & display result (Step 4)
function calculateResult() {
    const issueData = issueEstimates[simState.issue];
    const deviceTier = simState.model.tier;
    
    const priceRange = issueData.prices[deviceTier];
    const timeNeeded = issueData.time;
    const warranty = issueData.warranty;
    
    // Set UI elements
    document.getElementById("resDevice").textContent = simState.model.name;
    document.getElementById("resIssue").textContent = issueData.label;
    document.getElementById("resPrice").textContent = priceRange;
    document.getElementById("resTime").textContent = timeNeeded;
    document.getElementById("resWarranty").textContent = warranty;
    
    // Update WhatsApp link
    updateWhatsappMessage();
}

// Update WhatsApp text message and link
function updateWhatsappMessage() {
    const deliveryMethodEl = document.getElementById("deliveryMethod");
    simState.delivery = deliveryMethodEl ? deliveryMethodEl.value : "loja";
    
    let deliveryText = "Trarei à loja física";
    if (simState.delivery === "leva-traz-terrestre") {
        deliveryText = "Leva e Traz Terrestre (Moto)";
    } else if (simState.delivery === "resgate-nautico") {
        deliveryText = "Resgate Náutico (Leva e Traz por Barco ⛵)";
    }
    
    const issueData = issueEstimates[simState.issue];
    const deviceTier = simState.model.tier;
    const priceRange = issueData.prices[deviceTier];
    
    const textMessage = `Olá Brendo Costa! Fiz uma simulação de conserto no site:\n\n` +
        `📱 Aparelho: *${simState.model.name}*\n` +
        `🔧 Defeito/Serviço: *${issueData.label}*\n` +
        `💰 Faixa de Valor Estimada: *${priceRange}*\n` +
        `📍 Atendimento Solicitado: *${deliveryText}*\n\n` +
        `Gostaria de agendar para fazer uma avaliação do meu aparelho!`;
        
    const encodedMessage = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    const sendBtn = document.getElementById("sendOrderWhatsappBtn");
    if (sendBtn) {
        sendBtn.href = whatsappUrl;
    }
}

// Stepper Navigation Core
function goToStep(stepNum) {
    simState.step = stepNum;
    
    // Hide all steps, show active
    Object.keys(steps).forEach(k => {
        steps[k].classList.remove("active");
    });
    steps[stepNum].classList.add("active");
    
    // Update step dots
    document.querySelectorAll(".step-dot").forEach(dot => {
        const dStep = parseInt(dot.dataset.step);
        dot.classList.remove("active", "completed");
        
        if (dStep === stepNum) {
            dot.classList.add("active");
        } else if (dStep < stepNum) {
            dot.classList.add("completed");
        }
    });
}

function prevStep() {
    if (simState.step > 1) {
        goToStep(simState.step - 1);
    }
}

function resetSimulator() {
    simState = {
        step: 1,
        brand: null,
        model: null,
        issue: null,
        delivery: "loja"
    };
    
    // Remove selected state styles
    document.querySelectorAll(".option-btn, .list-item-btn").forEach(btn => btn.classList.remove("selected"));
    const deliveryMethodEl = document.getElementById("deliveryMethod");
    if (deliveryMethodEl) deliveryMethodEl.value = "loja";
    
    goToStep(1);
}
