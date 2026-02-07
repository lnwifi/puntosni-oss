let children = [];
let currentChild = null;
let selectedGender = 'boy';
let selectedAvatar = '👦';
let useFirebase = false;
let db = null;
let unsubscribeFromChildren = null;

let childrenContainer, mainContent, addChildBtn, addChildModal, newChildNameInput;
let saveChildBtn, cancelChildBtn, childNameDisplay, totalPointsDisplay, historyList;
let clearHistoryBtn, customActionInput, addCustomActionBtn, deleteChildBtn;
let firebaseModal, saveFirebaseConfigBtn, cancelFirebaseConfigBtn, clearFirebaseConfigBtn;
let configFirebaseBtn, storageStatus;

const boyAvatars = ['👦', '🧒', '👱', '👱‍♂️', '🧔', '👨‍🦱', '👨‍🦲', '🧑', '👲', '🤴', '🦸‍♂️', '🦹‍♂️', '👷', '💂', '🕵️‍♂️'];
const girlAvatars = ['👧', '👱‍♀️', '👩‍🦰', '👩‍🦳', '👩', '🧕', '👸', '🦸‍♀️', '🦹‍♀️', '💁‍♀️', '🙅‍♀️', '🙆‍♀️', '💃', '👯‍♀️'];

function getAvatar(name, gender = 'boy') {
    const avatarsList = gender === 'boy' ? boyAvatars : girlAvatars;
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return avatarsList[Math.abs(hash) % avatarsList.length];
}

async function saveToStorage() {
    if (useFirebase && db) {
        for (const child of children) {
            const docRef = doc(db, 'children', child.id);
            await setDoc(docRef, child);
        }
    } else {
        localStorage.setItem('children', JSON.stringify(children));
    }
}

async function deleteFromStorage(childId) {
    if (useFirebase && db) {
        const docRef = doc(db, 'children', childId);
        await deleteDoc(docRef);
    }
}

function loadChildrenFromStorage() {
    const savedChildren = localStorage.getItem('children');
    if (savedChildren) {
        children = JSON.parse(savedChildren);
        loadChildren();
    }
}

async function initFirebase() {
    const savedConfig = localStorage.getItem('firebaseConfig');
    if (!savedConfig) {
        loadChildrenFromStorage();
        return;
    }

    try {
        const firebaseConfig = JSON.parse(savedConfig);
        
        const app = initializeApp(firebaseConfig);
        db = getFirestore(app);
        useFirebase = true;
        updateStorageStatus();

        const q = query(collection(db, 'children'), orderBy('name'));
        unsubscribeFromChildren = onSnapshot(q, (snapshot) => {
            const newChildren = [];
            snapshot.forEach((doc) => {
                newChildren.push({ id: doc.id, ...doc.data() });
            });
            
            if (currentChild) {
                const updatedChild = newChildren.find(c => c.id === currentChild.id);
                if (updatedChild) {
                    currentChild = updatedChild;
                    childNameDisplay.textContent = currentChild.name;
                    totalPointsDisplay.textContent = currentChild.points;
                    updateHistory();
                }
            }
            
            children = newChildren;
            loadChildren();
        });
    } catch (error) {
        console.error('Error al inicializar Firebase:', error);
        useFirebase = false;
        loadChildrenFromStorage();
    }
}

function loadChildren() {
    const existingCards = childrenContainer.querySelectorAll('.child-card:not(.add-child)');
    existingCards.forEach(card => card.remove());
    
    children.forEach((child, index) => {
        const card = document.createElement('button');
        card.className = `child-card ${currentChild === child ? 'active' : ''}`;
        card.dataset.index = index;
        
        const avatar = child.avatar || getAvatar(child.name, child.gender || 'boy');
        if (!child.avatar) {
            child.avatar = avatar;
        }
        
        card.innerHTML = `
            <div class="child-avatar">${avatar}</div>
            <div class="child-name">${child.name}</div>
            <div class="child-points">${child.points} ⭐</div>
        `;
        
        card.addEventListener('click', () => selectChild(index));
        childrenContainer.insertBefore(card, addChildBtn);
    });
}

function selectChild(index) {
    const previousActive = childrenContainer.querySelector('.child-card.active');
    if (previousActive) {
        previousActive.classList.remove('active');
    }
    
    currentChild = children[index];
    const card = childrenContainer.querySelector(`.child-card[data-index="${index}"]`);
    if (card) {
        card.classList.add('active');
    }
    
    childNameDisplay.textContent = currentChild.name;
    totalPointsDisplay.textContent = currentChild.points;
    mainContent.style.display = 'block';
    updateHistory();
    updateRedeemButtons();
}

async function updatePoints(points) {
    if (!currentChild) return;
    
    currentChild.points += points;
    totalPointsDisplay.textContent = currentChild.points;
    
    await saveToStorage();
    
    updateRedeemButtons();
    
    const activeCard = childrenContainer.querySelector('.child-card.active');
    if (activeCard) {
        const pointsDisplay = activeCard.querySelector('.child-points');
        pointsDisplay.textContent = `${currentChild.points} ⭐`;
    }
    
    const animation = totalPointsDisplay.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.2)' },
        { transform: 'scale(1)' }
    ], {
        duration: 300,
        easing: 'ease-out'
    });
}

async function addHistory(action, points) {
    const now = new Date();
    const historyItem = {
        action: action,
        points: points,
        date: now.toLocaleDateString('es-ES', { 
            day: '2-digit', 
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    };
    
    currentChild.history.unshift(historyItem);
    if (currentChild.history.length > 50) {
        currentChild.history = currentChild.history.slice(0, 50);
    }
    
    await saveToStorage();
    updateHistory();
}

function updateHistory() {
    if (!currentChild || currentChild.history.length === 0) {
        historyList.innerHTML = '<p>No hay actividad reciente</p>';
        return;
    }
    
    historyList.innerHTML = currentChild.history.map(item => `
        <div class="history-item">
            <div class="history-action">
                <div>${item.action}</div>
                <div class="history-date">${item.date}</div>
            </div>
            <div class="history-points ${item.points > 0 ? 'positive' : 'negative'}">
                ${item.points > 0 ? '+' : ''}${item.points}
            </div>
        </div>
    `).join('');
}

function updateRedeemButtons() {
    const redeemButtons = document.querySelectorAll('.redeem-btn');
    redeemButtons.forEach(btn => {
        const rewardCard = btn.closest('.reward-card');
        const cost = parseInt(rewardCard.dataset.points);
        btn.disabled = currentChild.points < cost;
    });
}

async function handleAction(action, points) {
    if (!currentChild) return;
    
    await updatePoints(points);
    await addHistory(action, points);
}

async function redeemReward(points, rewardName) {
    if (!currentChild || currentChild.points < points) return;
    
    if (confirm(`¿Canjear ${rewardName} por ${points} puntos?`)) {
        await updatePoints(-points);
        await addHistory(`Canjeó: ${rewardName}`, -points);
    }
}

async function addChild(name) {
    if (!name.trim()) {
        alert('Por favor ingresa un nombre');
        return;
    }
    
    const newChild = {
        id: Date.now().toString(),
        name: name.trim(),
        points: 0,
        history: [],
        gender: selectedGender,
        avatar: selectedAvatar
    };
    
    children.push(newChild);
    await saveToStorage();
    selectChild(children.length - 1);
}

async function clearHistory() {
    if (!currentChild) return;
    
    if (confirm('¿Estás seguro de borrar todo el historial?')) {
        currentChild.history = [];
        await saveToStorage();
        updateHistory();
    }
}

async function deleteChild() {
    if (!currentChild) return;
    
    if (confirm(`¿Estás seguro de eliminar a ${currentChild.name}? Se perderán todos sus puntos y historial.`)) {
        await deleteFromStorage(currentChild.id);
        children = children.filter(c => c.id !== currentChild.id);
        currentChild = null;
        mainContent.style.display = 'none';
        loadChildren();
    }
}

function resetGenderSelection() {
    selectedGender = 'boy';
    selectedAvatar = '👦';
    document.querySelectorAll('.gender-option').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.dataset.gender === 'boy') {
            btn.classList.add('selected');
        }
    });
}

function updateStorageStatus() {
    if (useFirebase) {
        storageStatus.textContent = '☁️ Firebase';
    } else {
        storageStatus.textContent = '💾 LocalStorage';
    }
}

function saveFirebaseConfig() {
    const config = {
        apiKey: document.getElementById('firebase-api-key').value.trim(),
        authDomain: document.getElementById('firebase-auth-domain').value.trim(),
        projectId: document.getElementById('firebase-project-id').value.trim(),
        storageBucket: document.getElementById('firebase-storage-bucket').value.trim(),
        messagingSenderId: document.getElementById('firebase-messaging-sender-id').value.trim(),
        appId: document.getElementById('firebase-app-id').value.trim()
    };

    if (!config.apiKey || !config.projectId || !config.appId) {
        alert('Por favor completa al menos API Key, Project ID y App ID');
        return;
    }

    localStorage.setItem('firebaseConfig', JSON.stringify(config));
    firebaseModal.classList.remove('active');
    
    document.getElementById('firebase-api-key').value = '';
    document.getElementById('firebase-auth-domain').value = '';
    document.getElementById('firebase-project-id').value = '';
    document.getElementById('firebase-storage-bucket').value = '';
    document.getElementById('firebase-messaging-sender-id').value = '';
    document.getElementById('firebase-app-id').value = '';
    
    alert('Configuración guardada. Recargando...');
    location.reload();
}

function cancelFirebaseConfig() {
    firebaseModal.classList.remove('active');
    document.getElementById('firebase-api-key').value = '';
    document.getElementById('firebase-auth-domain').value = '';
    document.getElementById('firebase-project-id').value = '';
    document.getElementById('firebase-storage-bucket').value = '';
    document.getElementById('firebase-messaging-sender-id').value = '';
    document.getElementById('firebase-app-id').value = '';
}

function clearFirebaseConfig() {
    if (confirm('¿Borrar configuración de Firebase y volver a LocalStorage?')) {
        localStorage.removeItem('firebaseConfig');
        firebaseModal.classList.remove('active');
        alert('Configuración eliminada. Recargando...');
        location.reload();
    }
}





function initDOMReferences() {
    childrenContainer = document.getElementById('children-container');
    mainContent = document.getElementById('main-content');
    addChildBtn = document.getElementById('add-child-btn');
    addChildModal = document.getElementById('add-child-modal');
    newChildNameInput = document.getElementById('new-child-name');
    saveChildBtn = document.getElementById('save-child');
    cancelChildBtn = document.getElementById('cancel-child');
    childNameDisplay = document.getElementById('child-name');
    totalPointsDisplay = document.getElementById('total-points');
    historyList = document.getElementById('history-list');
    clearHistoryBtn = document.getElementById('clear-history');
    customActionInput = document.getElementById('custom-action-input');
    addCustomActionBtn = document.getElementById('add-custom-action');
    deleteChildBtn = document.getElementById('delete-child-btn');

    firebaseModal = document.getElementById('firebase-modal');
    saveFirebaseConfigBtn = document.getElementById('save-firebase-config');
    cancelFirebaseConfigBtn = document.getElementById('cancel-firebase-config');
    clearFirebaseConfigBtn = document.getElementById('clear-firebase-config');
    configFirebaseBtn = document.getElementById('config-firebase-btn');
    storageStatus = document.getElementById('storage-status');
}

function initEventListeners() {
    if (!addChildBtn) {
        console.error('Error: addChildBtn no encontrado');
        return;
    }

    addChildBtn.addEventListener('click', () => {
        addChildModal.classList.add('active');
        newChildNameInput.focus();
        resetGenderSelection();
    });

    cancelChildBtn.addEventListener('click', () => {
        addChildModal.classList.remove('active');
        newChildNameInput.value = '';
        resetGenderSelection();
    });

    document.querySelectorAll('.gender-option').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.gender-option').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedGender = btn.dataset.gender;
            selectedAvatar = btn.dataset.avatar;
        });
    });

    saveChildBtn.addEventListener('click', () => {
        addChild(newChildNameInput.value);
        addChildModal.classList.remove('active');
        newChildNameInput.value = '';
    });

    newChildNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addChild(newChildNameInput.value);
            addChildModal.classList.remove('active');
            newChildNameInput.value = '';
        }
    });

    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            const isPenalty = btn.classList.contains('penalty');
            handleAction(action, isPenalty ? -10 : 10);
        });
    });

    document.querySelectorAll('.redeem-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const rewardCard = btn.closest('.reward-card');
            const points = parseInt(rewardCard.dataset.points);
            const rewardName = rewardCard.querySelector('.reward-name').textContent;
            redeemReward(points, rewardName);
        });
    });

    addCustomActionBtn.addEventListener('click', () => {
        const action = customActionInput.value.trim();
        if (action) {
            handleAction(action, 10);
            customActionInput.value = '';
        }
    });

    customActionInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const action = customActionInput.value.trim();
            if (action) {
                handleAction(action, 10);
                customActionInput.value = '';
            }
        }
    });

    clearHistoryBtn.addEventListener('click', clearHistory);
    deleteChildBtn.addEventListener('click', deleteChild);

    addChildModal.addEventListener('click', (e) => {
        if (e.target === addChildModal) {
            addChildModal.classList.remove('active');
            newChildNameInput.value = '';
            resetGenderSelection();
        }
    });

    configFirebaseBtn.addEventListener('click', () => {
        firebaseModal.classList.add('active');
    });

    saveFirebaseConfigBtn.addEventListener('click', saveFirebaseConfig);
    cancelFirebaseConfigBtn.addEventListener('click', cancelFirebaseConfig);
    clearFirebaseConfigBtn.addEventListener('click', clearFirebaseConfig);

    firebaseModal.addEventListener('click', (e) => {
        if (e.target === firebaseModal) {
            cancelFirebaseConfig();
        }
    });
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then((registration) => {
            console.log('ServiceWorker registrado con éxito:', registration.scope);
        }).catch((error) => {
            console.log('Error al registrar ServiceWorker:', error);
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    initDOMReferences();
    initEventListeners();
    resetGenderSelection();
    initFirebase();
});