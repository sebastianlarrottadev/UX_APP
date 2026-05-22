// ══════════════════════════════════════════
// ¿Así? — App Engine
// ══════════════════════════════════════════

// ── INGREDIENT CATALOG ──
const ingredientCatalog = {
    arroz: { label: 'Arroz', emoji: '🍚', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=240&q=80' },
    atun: { label: 'Atún', emoji: '🐟', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=240&q=80' },
    ensalada: { label: 'Ensalada', emoji: '🥗', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=240&q=80' },
    huevo: { label: 'Huevo', emoji: '🥚', img: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=240&q=80' },
    pasta: { label: 'Pasta', emoji: '🍝', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=240&q=80' },
    pan: { label: 'Pan', emoji: '🍞', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=240&q=80' },
    garbanzos: { label: 'Garbanzos', emoji: '🫘', img: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=240&q=80' },
    tomate: { label: 'Tomate', emoji: '🍅', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=240&q=80' },
    pollo: { label: 'Pollo', emoji: '🍗', img: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=240&q=80' },
    aguacate: { label: 'Aguacate', emoji: '🥑', img: 'https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?w=240&q=80' },
    lentejas: { label: 'Lentejas', emoji: '🫘', img: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=240&q=80' },
    avena: { label: 'Avena', emoji: '🥣', img: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=240&q=80' },
    yogurt: { label: 'Yogurt', emoji: '🥛', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=240&q=80' },
    papa: { label: 'Papa', emoji: '🥔', img: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=240&q=80' },
    queso: { label: 'Queso', emoji: '🧀', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=240&q=80' }
};

// ── RECIPE DATABASE ──
const recipes = {
    atun: { title: 'Atún con arroz', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80', racion: '1 Persona', calorias: '350 kcal', ingredientIds: ['arroz', 'atun'], contexts: ['apurado', 'poco_presupuesto', 'comida_rapida'], time: '12 min', effort: 'Bajo', budget: true, ingredientes: ['Arroz', 'Atún en lata', 'Aceite de oliva', 'Sal'], pasos: ['Cocinar el arroz en agua con sal hasta que esté tierno y escurrir bien.', 'Añadir el atún previamente escurrido al recipiente con el arroz.', 'Añadir una pizca de sal y un chorrito de aceite de oliva virgen extra.'] },
    cuscus: { title: 'Cuscús con atún', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80', racion: '1 Persona', calorias: '320 kcal', ingredientIds: ['atun', 'tomate'], contexts: ['apurado', 'sin_ganas', 'comida_rapida'], time: '10 min', effort: 'Bajo', budget: true, ingredientes: ['Cuscús', 'Atún en lata', 'Tomate', 'Limón', 'Aceite de oliva'], pasos: ['Hidratar el cuscús en agua hirviendo con sal durante 5 minutos.', 'Cortar el tomate en dados pequeños y reservar.', 'Mezclar todo con el atún escurrido y aliñar con limón y aceite.'] },
    garbanzos: { title: 'Ensalada de garbanzos', img: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=800&q=80', racion: '1 Persona', calorias: '280 kcal', ingredientIds: ['garbanzos', 'tomate', 'ensalada'], contexts: ['poco_presupuesto', 'sin_ganas', 'cocinando_para_otros'], time: '9 min', effort: 'Bajo', budget: true, ingredientes: ['Garbanzos cocidos', 'Tomate cherry', 'Pepino', 'Limón', 'Aceite de oliva', 'Sal'], pasos: ['Lavar y escurrir bien los garbanzos de lata.', 'Picar verduras al gusto: tomate, pepino, cebolla.', 'Aliñar con jugo de limón, aceite de oliva y sal.'] },
    quinoa: { title: 'Bowl de quinoa y aguacate', img: 'https://images.unsplash.com/photo-1512058454905-6b841e7ad132?w=800&q=80', racion: '1 Persona', calorias: '420 kcal', ingredientIds: ['aguacate', 'ensalada'], contexts: ['antojo', 'cocinando_para_otros'], time: '18 min', effort: 'Medio', budget: false, ingredientes: ['Quinoa', 'Aguacate', 'Espinacas baby', 'Limón', 'Aceite de oliva', 'Sésamo'], pasos: ['Cocinar la quinoa en agua con sal durante 15 minutos.', 'Cortar el aguacate en láminas y exprimir limón.', 'Montar el bowl con quinoa, espinacas, aguacate y sésamo.'] },
    tostadas: { title: 'Tostadas de garbanzo crujiente', img: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=800&q=80', racion: '1 Persona', calorias: '390 kcal', ingredientIds: ['pan', 'garbanzos'], contexts: ['antojo', 'poco_presupuesto', 'cocinando_para_otros'], time: '16 min', effort: 'Medio', budget: true, ingredientes: ['Pan integral', 'Garbanzos cocidos', 'Pimentón', 'Ajo en polvo', 'Aceite de oliva', 'Perejil'], pasos: ['Escurrir garbanzos, secar y mezclar con pimentón, ajo y aceite.', 'Dorar los garbanzos hasta que estén crujientes.', 'Tostar el pan y montar con garbanzos y perejil.'] },
    huevo_pan: { title: 'Tostada con huevo', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80', racion: '1 Persona', calorias: '310 kcal', ingredientIds: ['pan', 'huevo'], contexts: ['apurado', 'sin_ganas', 'despues_trabajo'], time: '8 min', effort: 'Bajo', budget: true, ingredientes: ['Pan', 'Huevo', 'Aceite', 'Sal'], pasos: ['Tostar el pan al gusto.', 'Freír o cocer el huevo como prefieras.', 'Montar sobre el pan con sal y aceite.'] },
    pasta_tomate: { title: 'Pasta con tomate', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80', racion: '1 Persona', calorias: '400 kcal', ingredientIds: ['pasta', 'tomate'], contexts: ['cansado', 'despues_trabajo', 'poco_presupuesto'], time: '18 min', effort: 'Bajo', budget: true, ingredientes: ['Pasta', 'Tomate triturado', 'Ajo', 'Aceite de oliva', 'Sal'], pasos: ['Hervir la pasta según instrucciones.', 'Sofreír ajo picado en aceite y añadir tomate.', 'Mezclar la pasta con la salsa.'] },
    arroz_pollo: { title: 'Arroz con pollo', img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&q=80', racion: '1 Persona', calorias: '450 kcal', ingredientIds: ['arroz', 'pollo'], contexts: ['cansado', 'despues_trabajo', 'cocinando_para_otros'], time: '24 min', effort: 'Medio', budget: true, ingredientes: ['Arroz', 'Pollo', 'Cebolla', 'Aceite', 'Sal'], pasos: ['Cocinar el arroz en agua con sal.', 'Dorar el pollo troceado con cebolla.', 'Mezclar todo y servir caliente.'] },
    ensalada_huevo: { title: 'Ensalada con huevo', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80', racion: '1 Persona', calorias: '250 kcal', ingredientIds: ['ensalada', 'huevo', 'tomate'], contexts: ['sin_ganas', 'comida_rapida', 'poco_presupuesto'], time: '11 min', effort: 'Bajo', budget: true, ingredientes: ['Ensalada mixta', 'Huevo cocido', 'Tomate', 'Aceite', 'Vinagre'], pasos: ['Cocer el huevo 10 minutos y pelar.', 'Lavar y trocear la ensalada y el tomate.', 'Aliñar con aceite y vinagre.'] },
    arroz_huevo_tomate: { title: 'Arroz salteado con huevo y tomate', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80', racion: '1 Persona', calorias: '430 kcal', ingredientIds: ['arroz', 'huevo', 'tomate'], contexts: ['cansado', 'apurado', 'poco_presupuesto'], time: '14 min', effort: 'Bajo', budget: true, ingredientes: ['Arroz cocido', 'Huevo', 'Tomate', 'Aceite', 'Sal'], pasos: ['Saltear el tomate en una sartén con aceite.', 'Añadir arroz cocido y mover hasta calentar.', 'Agregar huevo batido y mezclar hasta cuajar.'] },
    pasta_atun: { title: 'Pasta con atún y tomate', img: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800&q=80', racion: '1 Persona', calorias: '460 kcal', ingredientIds: ['pasta', 'atun', 'tomate'], contexts: ['despues_trabajo', 'apurado', 'poco_presupuesto'], time: '15 min', effort: 'Bajo', budget: true, ingredientes: ['Pasta', 'Atún', 'Tomate', 'Aceite de oliva', 'Orégano'], pasos: ['Hervir la pasta al dente.', 'Calentar tomate y atún en una sartén.', 'Mezclar con orégano y un chorrito de aceite.'] },
    lentejas_arroz: { title: 'Lentejas con arroz', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80', racion: '1 Persona', calorias: '440 kcal', ingredientIds: ['lentejas', 'arroz'], contexts: ['cansado', 'poco_presupuesto', 'despues_trabajo'], time: '20 min', effort: 'Bajo', budget: true, ingredientes: ['Lentejas cocidas', 'Arroz', 'Cebolla', 'Comino', 'Aceite'], pasos: ['Calentar las lentejas con cebolla y comino.', 'Preparar o calentar arroz blanco.', 'Servir junto con un toque de aceite.'] },
    papa_huevo: { title: 'Papa salteada con huevo', img: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=800&q=80', racion: '1 Persona', calorias: '380 kcal', ingredientIds: ['papa', 'huevo'], contexts: ['cansado', 'poco_presupuesto', 'sin_ganas'], time: '17 min', effort: 'Bajo', budget: true, ingredientes: ['Papa cocida', 'Huevo', 'Cebolla', 'Aceite', 'Sal'], pasos: ['Cortar la papa en cubos pequeños.', 'Dorarla con cebolla y aceite.', 'Añadir el huevo y mezclar hasta que quede jugoso.'] },
    aguacate_huevo: { title: 'Tostada de aguacate con huevo', img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80', racion: '1 Persona', calorias: '360 kcal', ingredientIds: ['pan', 'aguacate', 'huevo'], contexts: ['antojo', 'comida_rapida', 'despues_trabajo'], time: '10 min', effort: 'Bajo', budget: false, ingredientes: ['Pan', 'Aguacate', 'Huevo', 'Limón', 'Sal'], pasos: ['Tostar el pan.', 'Aplastar aguacate con limón y sal.', 'Añadir huevo encima y servir.'] },
    queso_tomate_pan: { title: 'Pan con queso y tomate', img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80', racion: '1 Persona', calorias: '330 kcal', ingredientIds: ['pan', 'queso', 'tomate'], contexts: ['sin_ganas', 'comida_rapida', 'antojo'], time: '7 min', effort: 'Bajo', budget: false, ingredientes: ['Pan', 'Queso', 'Tomate', 'Aceite de oliva', 'Sal'], pasos: ['Tostar el pan ligeramente.', 'Añadir queso y tomate en rodajas.', 'Terminar con aceite y sal.'] },
    avena_yogurt: { title: 'Avena con yogurt', img: 'https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=800&q=80', racion: '1 Persona', calorias: '300 kcal', ingredientIds: ['avena', 'yogurt'], contexts: ['apurado', 'sin_ganas', 'comida_rapida'], time: '5 min', effort: 'Bajo', budget: true, ingredientes: ['Avena', 'Yogurt', 'Fruta', 'Canela', 'Miel opcional'], pasos: ['Mezclar avena y yogurt.', 'Añadir fruta picada.', 'Terminar con canela o un poco de miel.'] },
    pollo_ensalada: { title: 'Ensalada tibia de pollo', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80', racion: '1 Persona', calorias: '390 kcal', ingredientIds: ['pollo', 'ensalada', 'tomate'], contexts: ['cocinando_para_otros', 'despues_trabajo', 'antojo'], time: '18 min', effort: 'Medio', budget: false, ingredientes: ['Pollo', 'Ensalada', 'Tomate', 'Aceite de oliva', 'Limón'], pasos: ['Dorar el pollo en tiras.', 'Servir sobre ensalada y tomate.', 'Aliñar con limón y aceite.'] }
};

// ── CONTEXT COPY AND SUGGESTION MAPPING ──
const ctxLabels = {
    cansado: 'cansado/a',
    apurado: 'apurado/a',
    cocinando_para_otros: 'cocinando para otros',
    poco_presupuesto: 'con poco presupuesto',
    sin_ganas: 'sin ganas de cocinar',
    antojo: 'con antojo',
    despues_trabajo: 'después del trabajo',
    comida_rapida: 'buscando comida rápida',
    otro: 'en otro contexto'
};

const ctxShortLabels = {
    cansado: 'Cansado/a',
    apurado: 'Apurado/a',
    cocinando_para_otros: 'Para otros',
    poco_presupuesto: 'Poco $',
    sin_ganas: 'Sin ganas',
    antojo: 'Antojo',
    despues_trabajo: 'Post-trabajo',
    comida_rapida: 'Rápida',
    otro: 'Otro'
};

const ctxStrategy = {
    cansado: 'priorizo comidas cálidas, saciantes y con pocos pasos',
    apurado: 'busco opciones que se resuelvan rápido con lo que ya tienes',
    cocinando_para_otros: 'subo recetas fáciles de compartir y ajustar',
    poco_presupuesto: 'favorezco ingredientes rendidores y combinaciones simples',
    sin_ganas: 'elijo platos de mínima fricción y limpieza fácil',
    antojo: 'mezclo algo conocido con un giro más gustoso',
    despues_trabajo: 'prefiero cenas completas, rápidas y reconfortantes',
    comida_rapida: 'mantengo preparaciones de pocos minutos',
    otro: 'combino tus ingredientes recientes con opciones flexibles'
};

const ingredientToRecipe = Object.entries(recipes).reduce((map, [recipeId, recipe]) => {
    recipe.ingredientIds.forEach(ingredientId => {
        if (!map[ingredientId]) map[ingredientId] = [];
        map[ingredientId].push(recipeId);
    });
    return map;
}, {});

// ── STATE ──
let currentPage = 'page-hoy';
let previousPage = 'page-hoy';
let selectedMood = null;

const navMap = {
    'page-hoy': 'nav-hoy', 'page-registro': 'nav-registro',
    'page-dashboard': 'nav-dashboard', 'page-recetas': 'nav-recetas',
    'page-perfil': null, 'page-detalle': null, 'page-onboarding': null,
    'page-como-funciona': null
};

// ── HELPERS ──
function getRegistros() { return JSON.parse(localStorage.getItem('registros') || '[]'); }
function getUserName() { return localStorage.getItem('userName') || ''; }
function getInitial() { const n = getUserName(); return n ? n.charAt(0).toUpperCase() : '?'; }
function getCustomIngredients() { return JSON.parse(localStorage.getItem('customIngredients') || '{}'); }
function saveCustomIngredients(ingredients) { localStorage.setItem('customIngredients', JSON.stringify(ingredients)); }
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function slugifyIngredient(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}
function prettifyIngredientId(id) {
    return String(id).replace(/^custom_/, '').replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
}
function getIngredientMeta(id) {
    return ingredientCatalog[id] || getCustomIngredients()[id] || { label: prettifyIngredientId(id), emoji: '🥣', img: '' };
}
function getIngredientLabel(id, registro) {
    return registro?.ingredientLabels?.[id] || getIngredientMeta(id).label || prettifyIngredientId(id);
}

function showToast(msg, isError) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = 'toast' + (isError ? ' error' : '');
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => t.classList.remove('show'), 2500);
}

// ── NAVIGATION ──
function navigateTo(pageId, data) {
    previousPage = currentPage;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(pageId);
    page.classList.add('active');
    currentPage = pageId;

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const navId = navMap[pageId];
    if (navId) document.getElementById(navId).classList.add('active');

    const noNav = ['page-detalle', 'page-onboarding', 'page-como-funciona'];
    document.getElementById('bottom-nav').style.display = noNav.includes(pageId) ? 'none' : '';

    if (pageId === 'page-detalle' && data) loadDetalle(data);
    if (pageId === 'page-hoy') renderHoy();
    if (pageId === 'page-dashboard') renderDashboard();
    if (pageId === 'page-perfil') renderPerfil();
    if (pageId === 'page-recetas') renderRecetas();
    if (pageId === 'page-registro') {
        renderIngredientGrid();
        updateRegistroCounter();
    }

    page.querySelector('.scroll-content, #detalle-scroll')?.scrollTo(0, 0);
}

function goBack() { navigateTo(previousPage); }

// ── ONBOARDING ──
function submitOnboarding() {
    const input = document.getElementById('onboarding-name');
    const name = input.value.trim();
    if (!name) { input.classList.add('error'); setTimeout(() => input.classList.remove('error'), 600); return; }
    localStorage.setItem('userName', name);
    localStorage.removeItem('hasSeenHowItWorks');
    navigateTo('page-como-funciona');
}

function finishHowItWorks() {
    localStorage.setItem('hasSeenHowItWorks', 'true');
    navigateTo('page-registro');
}

// ── REGISTRO ──
function renderIngredientGrid() {
    const grid = document.getElementById('ingredient-grid');
    if (!grid) return;

    const selectedIds = new Set([...grid.querySelectorAll('.ingredient-btn.selected')].map(btn => btn.dataset.id));
    const customIngredients = getCustomIngredients();
    const allIngredients = [
        ...Object.entries(ingredientCatalog),
        ...Object.entries(customIngredients)
    ];

    grid.innerHTML = allIngredients.map(([id, meta]) => {
        const selected = selectedIds.has(id);
        const fallbackStyle = meta.img ? 'style="display:none;"' : '';
        const img = meta.img
            ? `<img src="${meta.img}" alt="${escapeHtml(meta.label)}" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';">`
            : '';

        return `<button class="ingredient-btn ${selected ? 'selected' : ''}" data-id="${id}" data-label="${escapeHtml(meta.label)}" aria-pressed="${selected ? 'true' : 'false'}" onclick="toggleIngredient(this)">
            <span class="ingredient-photo">${img}<span class="ingredient-emoji" ${fallbackStyle}>${meta.emoji || '🥣'}</span></span>
            <span class="ingredient-label">${escapeHtml(meta.label)}</span>
        </button>`;
    }).join('');
}

function toggleIngredient(btn) {
    const selected = btn.classList.toggle('selected');
    btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
}

function selectIngredientById(id) {
    const btn = document.querySelector(`.ingredient-btn[data-id="${id}"]`);
    if (!btn) return;
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
    btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

function addCustomIngredient() {
    const input = document.getElementById('custom-ingredient-input');
    const label = input.value.trim().replace(/\s+/g, ' ');
    if (!label) { showToast('Escribe un ingrediente', true); return; }

    const normalized = slugifyIngredient(label);
    if (!normalized) { showToast('Usa letras o números para el ingrediente', true); return; }

    const knownIngredients = { ...ingredientCatalog, ...getCustomIngredients() };
    const existing = Object.entries(knownIngredients).find(([, meta]) => slugifyIngredient(meta.label) === normalized);
    if (existing) {
        selectIngredientById(existing[0]);
        input.value = '';
        return;
    }

    const id = `custom_${normalized}`;
    const customIngredients = getCustomIngredients();
    customIngredients[id] = { label, emoji: '🥣', img: '' };
    saveCustomIngredients(customIngredients);
    renderIngredientGrid();
    selectIngredientById(id);
    input.value = '';
    showToast('Ingrediente añadido');
}

function toggleTag(btn) {
    document.querySelectorAll('.context-tag').forEach(t => t.classList.remove('selected'));
    btn.classList.add('selected');
}
function selectMood(btn, mood) {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedMood = mood;
}

function updateRegistroCounter() {
    const count = getRegistros().length;
    const el = document.getElementById('registro-count');
    if (el) el.textContent = count;
}

function saveRegistro() {
    const selectedIngredientButtons = [...document.querySelectorAll('.ingredient-btn.selected')];
    const ingredientes = selectedIngredientButtons.map(b => b.dataset.id);
    const ingredientLabels = selectedIngredientButtons.reduce((labels, btn) => {
        labels[btn.dataset.id] = btn.dataset.label || getIngredientLabel(btn.dataset.id);
        return labels;
    }, {});
    const contextoEl = document.querySelector('.context-tag.selected');
    const contexto = contextoEl ? contextoEl.dataset.ctx : null;
    const valoracion = selectedMood;

    if (!ingredientes.length) { showToast('Selecciona al menos un ingrediente', true); return; }
    if (!contexto) { showToast('Selecciona un contexto', true); return; }
    if (!valoracion) { showToast('Selecciona tu valoración', true); return; }

    const registro = {
        id: Date.now(),
        fecha: new Date().toISOString(),
        ingredientes, ingredientLabels, contexto, valoracion
    };

    const registros = getRegistros();
    registros.push(registro);
    localStorage.setItem('registros', JSON.stringify(registros));

    // Confirm
    const count = registros.length;
    const sub = document.getElementById('save-confirm-sub');
    sub.textContent = `¡Registro #${count} guardado! Ya puedes ver tus sugerencias. 🌱`;

    const confirm = document.getElementById('save-confirm');
    confirm.classList.add('show');
    setTimeout(() => {
        confirm.classList.remove('show');
        document.querySelectorAll('.ingredient-btn').forEach(b => {
            b.classList.remove('selected');
            b.setAttribute('aria-pressed', 'false');
        });
        document.querySelectorAll('.context-tag').forEach(t => t.classList.remove('selected'));
        document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
        const customInput = document.getElementById('custom-ingredient-input');
        if (customInput) customInput.value = '';
        selectedMood = null;
        updateRegistroCounter();
        navigateTo('page-hoy');
    }, 1800);
}

// ── PATTERN DETECTION ──
function detectPatterns() {
    const registros = getRegistros();
    if (registros.length < 1) return null;

    const latest = registros[registros.length - 1];
    const ingCount = {};
    const likedIngCount = {};
    const dislikedIngCount = {};
    const ctxCount = {};
    const combos = {};
    const valCount = { 'sí me gustó': 0, 'más o menos': 0, 'no me gustó': 0 };

    registros.forEach(r => {
        ctxCount[r.contexto] = (ctxCount[r.contexto] || 0) + 1;
        if (valCount[r.valoracion] !== undefined) valCount[r.valoracion]++;

        r.ingredientes.forEach(ingredientId => {
            ingCount[ingredientId] = (ingCount[ingredientId] || 0) + 1;
            const comboKey = `${r.contexto}|${ingredientId}`;
            combos[comboKey] = (combos[comboKey] || 0) + 1;

            if (r.valoracion === 'sí me gustó') likedIngCount[ingredientId] = (likedIngCount[ingredientId] || 0) + 1;
            if (r.valoracion === 'no me gustó') dislikedIngCount[ingredientId] = (dislikedIngCount[ingredientId] || 0) + 1;
        });
    });

    const topIngredients = Object.entries(ingCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const likedIngredients = Object.entries(likedIngCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const dislikedIngredients = Object.entries(dislikedIngCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const topContexts = Object.entries(ctxCount).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const topCombo = Object.entries(combos).sort((a, b) => b[1] - a[1])[0];
    const latestLabels = latest.ingredientes.map(id => getIngredientLabel(id, latest));
    const latestContextLabel = ctxLabels[latest.contexto] || latest.contexto;
    const strategy = ctxStrategy[latest.contexto] || ctxStrategy.otro;

    let patternText = `Con tu último registro (${latestLabels.join(', ')}) y estando ${latestContextLabel}, ${strategy}.`;
    if (topCombo) {
        const [comboKey, comboCount] = topCombo;
        const [ctx, ingredientId] = comboKey.split('|');
        const ctxTotal = ctxCount[ctx] || 1;
        const comboLabel = getIngredientLabel(ingredientId);
        if (comboCount > 1) {
            patternText = `Cuando estás ${ctxLabels[ctx] || ctx}, ${comboCount} de ${ctxTotal} registros incluyen ${comboLabel}. ${ctxStrategy[ctx] || ctxStrategy.otro}.`;
        }
    }

    return {
        topIngredients,
        likedIngredients,
        dislikedIngredients,
        topContexts,
        patternText,
        total: registros.length,
        valCount,
        topCombo,
        latest
    };
}

// ── RENDER: DASHBOARD ──
function renderDashboard() {
    const container = document.getElementById('dashboard-content');
    const name = getUserName();
    const registros = getRegistros();
    const count = registros.length;
    const patterns = detectPatterns();

    let html = `<div class="dashboard-heading">Hola ${name},<br>`;
    if (patterns) html += `esto hemos aprendido</div>`;
    else html += `comienza a registrar</div>`;

    html += `<p class="dashboard-sub" style="margin-bottom:20px;">Observamos tus decisiones con calma, sin juicios.</p>`;

    if (!patterns) {
        html += `<div class="empty-state"><div class="empty-state-icon">📝</div><div class="empty-state-title">Sin registros aún</div><div class="empty-state-text">Registra tu primera comida para comenzar.</div><button class="btn-primary" style="max-width:260px;" onclick="navigateTo('page-registro')">Ir a registrar</button></div>`;
    } else {
        // Insight card
        html += `<div class="insight-card"><div class="insight-label">Tu patrón detectado</div><div class="insight-text">${patterns.patternText}</div><div style="font-size:13px;opacity:0.7;margin-bottom:16px;">Basado en ${patterns.total} registro${patterns.total > 1 ? 's' : ''}</div><button class="insight-cta" onclick="navigateTo('page-hoy')"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Ver sugerencias</button></div>`;

        // Stats
        const uniqueDates = [...new Set(registros.map(r => r.fecha.split('T')[0]))];
        html += `<div class="stats-row"><div class="stat-card"><div class="stat-value">${count}</div><div class="stat-label">Registros</div></div><div class="stat-card"><div class="stat-value">${uniqueDates.length}<span style="font-size:16px;color:var(--green-light);">📅</span></div><div class="stat-label">Días</div></div><div class="stat-card"><div class="stat-value">${patterns.valCount['sí me gustó']}<span style="font-size:16px;color:var(--green-dark);">♥</span></div><div class="stat-label">Gustaron</div></div></div>`;

        // Top ingredients
        html += `<div class="card" style="margin-bottom:20px;"><div class="section-label" style="margin-bottom:16px;">TUS INGREDIENTES MÁS USADOS</div><div style="display:flex;flex-direction:column;gap:10px;">`;
        const colors = ['var(--green-dark)', 'var(--green-mid)', 'var(--green-light)', 'var(--green-muted)'];
        patterns.topIngredients.forEach(([ing, cnt], i) => {
            const pct = Math.round((cnt / count) * 100);
            html += `<div style="display:flex;align-items:center;gap:10px;"><span style="font-size:13px;color:var(--text-secondary);width:86px;">${getIngredientLabel(ing)}</span><div style="flex:1;height:8px;background:var(--cream-dark);border-radius:4px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:${colors[i] || colors[3]};border-radius:4px;"></div></div><span style="font-size:12px;color:var(--text-muted);">${pct}%</span></div>`;
        });
        html += `</div></div>`;

        // Context patterns
        const ctxEmoji = { cansado: '😴', apurado: '⚡', cocinando_para_otros: '👥', poco_presupuesto: '💰', sin_ganas: '😮‍💨', antojo: '🤤', despues_trabajo: '🏠', comida_rapida: '🍔', otro: '🔄' };
        html += `<div class="card" style="margin-bottom:20px;"><div class="section-label" style="margin-bottom:14px;">CONTEXTOS FRECUENTES</div><div style="display:flex;flex-wrap:wrap;gap:8px;">`;
        patterns.topContexts.forEach(([ctx, cnt]) => {
            const pct = Math.round((cnt / count) * 100);
            html += `<span class="tag">${ctxEmoji[ctx] || '📌'} ${ctxShortLabels[ctx] || ctx} (${pct}%)</span>`;
        });
        html += `</div></div>`;
    }

    // HISTORIAL DE REGISTROS (always shown)
    html += renderHistorial(registros);

    container.innerHTML = html;
}

// ── RENDER: HISTORIAL ──
function renderHistorial(registros) {
    if (!registros.length) return '';
    const valEmoji = { 'sí me gustó': '😊', 'más o menos': '😐', 'no me gustó': '😞' };

    let html = `<div class="section-label" style="margin-top:20px;">HISTORIAL DE REGISTROS</div>`;

    // Group by date
    const grouped = {};
    registros.slice().reverse().forEach(r => {
        const date = r.fecha.split('T')[0];
        if (!grouped[date]) grouped[date] = [];
        grouped[date].push(r);
    });

    Object.entries(grouped).forEach(([date, dayRegs]) => {
        const d = new Date(date + 'T12:00:00');
        const dayLabel = d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'short' });
        html += `<div style="font-size:13px;font-weight:600;color:var(--text-muted);margin:14px 0 8px;text-transform:capitalize;">${dayLabel}</div>`;

        dayRegs.forEach(r => {
            const time = new Date(r.fecha).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
            const ingredientText = r.ingredientes.map(id => getIngredientLabel(id, r)).join(', ');
            html += `<div class="menu-row" style="margin-bottom:8px;cursor:default;">
                <div class="menu-row-left" style="gap:10px;">
                    <div style="font-size:22px;">${valEmoji[r.valoracion] || '📝'}</div>
                    <div>
                        <div class="menu-row-title" style="font-size:14px;">${ingredientText}</div>
                        <div class="menu-row-sub">${ctxShortLabels[r.contexto] || r.contexto} · ${time}</div>
                    </div>
                </div>
            </div>`;
        });
    });

    return html;
}

// ── RENDER: HOY (Sugerencias) ──
function renderHoy() {
    const container = document.getElementById('hoy-content');
    const avatar = document.getElementById('hoy-avatar');
    avatar.textContent = getInitial();

    const patterns = detectPatterns();

    if (!patterns) {
        container.innerHTML = `
            <div class="dashboard-heading">Qué comer hoy</div>
            <p class="dashboard-sub">Registra tu primera comida para recibir sugerencias.</p>
            <div class="empty-state"><div class="empty-state-icon">🍽️</div><div class="empty-state-title">Empieza registrando</div><div class="empty-state-text">Con tu primer registro ya tendrás sugerencias personalizadas.</div><button class="btn-primary" style="max-width:260px;" onclick="navigateTo('page-registro')">Registrar comida</button></div>`;
        return;
    }

    const suggestions = generateSuggestions(patterns);
    const latestLabels = patterns.latest.ingredientes.map(id => getIngredientLabel(id, patterns.latest));
    const latestContext = ctxShortLabels[patterns.latest.contexto] || patterns.latest.contexto;

    let html = `
        <div class="dashboard-heading">Qué comer hoy</div>
        <p class="dashboard-sub">Sugerencias basadas en tu último registro y tus patrones.</p>
        <div class="suggestion-insight">
            <div class="suggestion-insight-label">Patrón activo</div>
            <div class="suggestion-insight-text">${patterns.patternText}</div>
            <div class="suggestion-context-row">
                <span>${latestContext}</span>
                ${latestLabels.slice(0, 4).map(label => `<span>${escapeHtml(label)}</span>`).join('')}
            </div>
        </div>
        <div class="section-label">CARTA DE SUGERENCIAS</div>`;

    suggestions.forEach((s, i) => {
        const r = recipes[s.id];
        if (!r) return;
        const primary = i === 0;
        const ingredientChips = r.ingredientIds.slice(0, 3).map(id => {
            const meta = getIngredientMeta(id);
            return `<span>${meta.emoji || '•'} ${escapeHtml(meta.label)}</span>`;
        }).join('');

        html += `
        <div class="recipe-card ${primary ? 'recipe-card-featured' : ''}" onclick="navigateTo('page-detalle','${s.id}')">
            <div class="recipe-card-img">
                <img src="${r.img}" alt="${r.title}" onerror="this.parentElement.innerHTML='<div class=&quot;food-placeholder&quot;>🍽️</div>'">
                <span class="recipe-badge ${s.badgeClass}">${s.badge}</span>
            </div>
            <div class="recipe-card-body">
                <div class="recipe-title">${r.title}</div>
                <div class="recipe-meta">
                    <span class="recipe-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>${r.racion}</span>
                    <span class="recipe-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2L4.09 12.26A1 1 0 0 0 5 14h7v8l8.91-10.26A1 1 0 0 0 20 10h-7V2z"/></svg>${r.calorias}</span>
                    <span class="recipe-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="9"/></svg>${r.time}</span>
                </div>
                <div class="recipe-reason">${s.reason}</div>
                <div class="recipe-match-row">
                    <span>${s.match}% encaje</span>
                    <span>${r.effort}</span>
                    ${ingredientChips}
                </div>
                <div class="recipe-steps">${r.pasos.map((p, j) => `<div class="recipe-step"><span class="recipe-step-num">${j + 1}</span><span>${p}</span></div>`).join('')}</div>
                <button class="btn-primary" ${i > 0 ? 'style="background:var(--text-muted);"' : ''} onclick="event.stopPropagation(); navigateTo('page-detalle','${s.id}')">Elegir esta opción</button>
            </div>
        </div>`;
    });

    container.innerHTML = html;
}

function generateSuggestions(patterns) {
    const latest = patterns.latest;
    const latestIngredients = latest.ingredientes || [];
    const topIngredients = new Set(patterns.topIngredients.map(([id]) => id));
    const likedIngredients = new Set(patterns.likedIngredients.map(([id]) => id));
    const dislikedIngredients = new Set(patterns.dislikedIngredients.map(([id]) => id));
    const quickContexts = ['apurado', 'sin_ganas', 'comida_rapida'];

    const ranked = Object.entries(recipes).map(([id, recipe]) => {
        let score = 10;
        const reasons = [];
        const ingredientOverlap = recipe.ingredientIds.filter(ingredientId => latestIngredients.includes(ingredientId));
        const likedOverlap = recipe.ingredientIds.filter(ingredientId => likedIngredients.has(ingredientId));
        const topOverlap = recipe.ingredientIds.filter(ingredientId => topIngredients.has(ingredientId));
        const dislikedOverlap = recipe.ingredientIds.filter(ingredientId => dislikedIngredients.has(ingredientId));
        const contextHit = recipe.contexts.includes(latest.contexto);

        if (ingredientOverlap.length) {
            score += ingredientOverlap.length * 12;
            reasons.push(`usa ${ingredientOverlap.map(id => getIngredientLabel(id, latest)).join(' + ')}`);
        }

        if (contextHit) {
            score += 10;
            reasons.push(`encaja con ${ctxShortLabels[latest.contexto] || latest.contexto}`);
        }

        if (likedOverlap.length) score += likedOverlap.length * 5;
        if (topOverlap.length) score += topOverlap.length * 3;
        if (quickContexts.includes(latest.contexto) && recipe.effort === 'Bajo') {
            score += 6;
            reasons.push('tiene pocos pasos');
        }
        if (latest.contexto === 'poco_presupuesto' && recipe.budget) score += 6;
        if (latest.valoracion === 'no me gustó' && ingredientOverlap.length > 1) score -= 7;
        if (latest.valoracion === 'no me gustó' && dislikedOverlap.length) score -= dislikedOverlap.length * 2;
        if (!ingredientOverlap.length && !contextHit) score -= 3;

        return { id, score, reasons };
    }).sort((a, b) => b.score - a.score);

    const badges = [
        ['Mejor encaje', 'badge-habitual'],
        ['Cerca de tu patrón', 'badge-similar'],
        ['Variante simple', 'badge-similar'],
        ['Algo nuevo', 'badge-nuevo'],
        ['Plan B fácil', 'badge-nuevo']
    ];

    return ranked.slice(0, 5).map((item, index) => {
        const [badge, badgeClass] = badges[index] || badges[4];
        const fallbackReason = `Por tu contexto, ${ctxStrategy[latest.contexto] || ctxStrategy.otro}.`;
        const reason = item.reasons.length
            ? `Porque ${item.reasons.slice(0, 2).join(' y ')}.`
            : fallbackReason;

        return {
            id: item.id,
            badge,
            badgeClass,
            reason,
            match: Math.min(98, Math.max(62, Math.round(item.score * 1.6)))
        };
    });
}

// ── RENDER: PERFIL ──
function renderPerfil() {
    const container = document.getElementById('perfil-content');
    const name = getUserName();
    const registros = getRegistros();
    const count = registros.length;
    const liked = registros.filter(r => r.valoracion === 'sí me gustó').length;

    container.innerHTML = `
        <div class="perfil-hero">
            <div class="profile-avatar" style="display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;color:var(--green-dark);background:var(--green-muted);">${getInitial()}</div>
            <div class="profile-name">Hola, ${name}</div>
            <div class="profile-subtitle">Tu camino hacia el bienestar continúa hoy.</div>
        </div>
        <div class="stats-row">
            <div class="stat-card"><div class="stat-value">${count}</div><div class="stat-label">Registros</div></div>
            <div class="stat-card"><div class="stat-value">${liked}<span style="font-size:16px;">♥</span></div><div class="stat-label">Gustaron</div></div>
            <div class="stat-card"><div class="stat-value">${[...new Set(registros.map(r => r.fecha.split('T')[0]))].length}<span style="font-size:16px;">📅</span></div><div class="stat-label">Días</div></div>
        </div>
        <div class="menu-row" onclick="navigateTo('page-registro')">
            <div class="menu-row-left"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg><div><div class="menu-row-title">Nuevo registro</div><div class="menu-row-sub">Registra tu última comida</div></div></div>
            <div class="menu-row-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div class="menu-row" onclick="navigateTo('page-dashboard')">
            <div class="menu-row-left"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="14" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></svg><div><div class="menu-row-title">Ver mi progreso</div><div class="menu-row-sub">Patrones y estadísticas</div></div></div>
            <div class="menu-row-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="9 18 15 12 9 6"/></svg></div>
        </div>
        <div style="height:16px;"></div>
        <button class="btn-secondary" onclick="if(confirm('¿Borrar todos los datos?')){localStorage.clear();location.reload();}">Reiniciar datos</button>`;
}

// ── RENDER: RECETAS ──
function renderRecetas() {
    const container = document.getElementById('recetas-content');
    let html = `<div class="search-bar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><input type="text" placeholder="Buscar recetas..." oninput="filterRecipes(this.value)"></div><div id="recipe-list">`;

    Object.entries(recipes).forEach(([key, r]) => {
        html += `<div class="recipe-list-item" data-title="${r.title.toLowerCase()}" onclick="navigateTo('page-detalle','${key}')">
            <div class="recipe-list-img"><img src="${r.img.replace('w=800', 'w=200')}" alt="${r.title}" onerror="this.parentElement.innerHTML='🍽️'"></div>
            <div class="recipe-list-info"><div class="recipe-list-title">${r.title}</div><div class="recipe-list-meta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>${r.calorias}</div></div>
            <div class="recipe-list-fav"><svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>
        </div>`;
    });

    html += `</div>`;
    container.innerHTML = html;
}

function filterRecipes(query) {
    const items = document.querySelectorAll('.recipe-list-item');
    const q = query.toLowerCase();
    items.forEach(item => {
        item.style.display = item.dataset.title.includes(q) ? '' : 'none';
    });
}

// ── DETALLE ──
function loadDetalle(recipeId) {
    const r = recipes[recipeId];
    if (!r) return;
    document.getElementById('detalle-img').src = r.img;
    document.getElementById('detalle-img').alt = r.title;
    document.getElementById('detalle-title').textContent = r.title;
    document.getElementById('detalle-racion').textContent = r.racion;
    document.getElementById('detalle-calorias').textContent = r.calorias;

    document.getElementById('detalle-ingredientes').innerHTML = r.ingredientes.map(ing =>
        `<div class="ingredient-row"><div class="ingredient-check" onclick="toggleCheck(this)"></div><span class="ingredient-name">${ing}</span></div>`
    ).join('');

    document.getElementById('detalle-pasos').innerHTML = r.pasos.map((paso, i) =>
        `<div class="prep-step"><div class="prep-step-num">${i + 1}</div><div class="prep-step-text">${paso}</div></div>`
    ).join('');
}

function toggleCheck(el) {
    el.classList.toggle('checked');
    const name = el.closest('.ingredient-row').querySelector('.ingredient-name');
    name.style.textDecoration = el.classList.contains('checked') ? 'line-through' : '';
    name.style.color = el.classList.contains('checked') ? 'var(--text-muted)' : '';
}

function addToFavorites() {
    const btn = document.querySelector('#page-detalle .btn-primary');
    btn.textContent = '✓ Añadida a Mis Recetas';
    btn.style.background = 'var(--green-light)';
    setTimeout(() => {
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> Añadir a Mis Recetas`;
        btn.style.background = '';
    }, 2000);
}

// ── INIT ──
function initApp() {
    const name = getUserName();
    renderIngredientGrid();
    if (!name) {
        document.getElementById('page-onboarding').classList.add('active');
        document.getElementById('bottom-nav').style.display = 'none';
        currentPage = 'page-onboarding';
        document.getElementById('onboarding-name').addEventListener('keydown', e => {
            if (e.key === 'Enter') submitOnboarding();
        });
    } else {
        document.getElementById('page-hoy').classList.add('active');
        currentPage = 'page-hoy';
        renderHoy();
    }
    document.getElementById('custom-ingredient-input')?.addEventListener('keydown', e => {
        if (e.key === 'Enter') addCustomIngredient();
    });
    updateRegistroCounter();
}

initApp();
