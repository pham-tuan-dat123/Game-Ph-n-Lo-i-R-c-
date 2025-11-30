// Dữ liệu rác
const trashData = [
    { image: 'vỏ chuối.png', type: 'organic', name: 'Vỏ chuối' },
    { icon: '🦴', type: 'organic', name: 'Xương cá' },
    { icon: '🍎', type: 'organic', name: 'Táo hỏng' },
    { icon: '🥬', type: 'organic', name: 'Rau thừa' },
    { icon: '🥚', type: 'organic', name: 'Vỏ trứng' },
    { icon: '🍞', type: 'organic', name: 'Bánh mì mốc' },
    { icon: '🍂', type: 'organic', name: 'Lá cây' },
    { icon: '🥤', type: 'inorganic', name: 'Cốc nhựa' },
    { icon: '🥫', type: 'inorganic', name: 'Lon nước ngọt' },
    { icon: '🔋', type: 'inorganic', name: 'Pin cũ' },
    { icon: '🛍️', type: 'inorganic', name: 'Túi nilon' },
    { icon: '🍾', type: 'inorganic', name: 'Chai thủy tinh' },
    { icon: '🥡', type: 'inorganic', name: 'Hộp xốp' },
    { icon: '💿', type: 'inorganic', name: 'Đĩa CD cũ' }
];

let score = 0;
let itemsRemaining = 10;
const TOTAL_ITEMS = 10;

// Lấy các phần tử từ HTML để tương tác
const scoreEl = document.getElementById('score');
const remainingEl = document.getElementById('remaining');
const trashContainer = document.getElementById('trash-container');
const modal = document.getElementById('game-over-modal');
const finalScoreEl = document.getElementById('final-score');

// Hàm khởi tạo game
function initGame() {
    score = 0;
    itemsRemaining = TOTAL_ITEMS;
    scoreEl.innerText = score;
    remainingEl.innerText = itemsRemaining;
    
    modal.style.display = 'none';
    trashContainer.innerHTML = '';

    for (let i = 0; i < TOTAL_ITEMS; i++) {
        createRandomTrash(i);
    }
}

// Hàm tạo rác ngẫu nhiên
function createRandomTrash(idIndex) {
    const randomData = trashData[Math.floor(Math.random() * trashData.length)];
    
    const el = document.createElement('div');
    el.classList.add('trash-item');
       // --- QUAN TRỌNG: ĐOẠN KIỂM TRA ẢNH ---
    // Nếu có đường dẫn ảnh (image) thì tạo thẻ <img>
    if (randomData.image) {
        // Dùng innerHTML để chèn thẻ ảnh
        el.innerHTML = `<img src="${randomData.image}" class="trash-img" alt="${randomData.name}">`;
    } 
    // Nếu không có ảnh, thì mới dùng icon (Emoji)
    else {
   
    el.innerText = randomData.icon;
    }
    el.title = randomData.name;
    el.id = 'trash-' + idIndex;
    el.draggable = true;

    // Sự kiện bắt đầu kéo
    el.ondragstart = (event) => {
        const dragData = {
            type: randomData.type,
            elementId: el.id
        };
        event.dataTransfer.setData("text/plain", JSON.stringify(dragData));
        setTimeout(() => el.style.opacity = '0.4', 0);
    };

    // Sự kiện kết thúc kéo (dù thả đúng hay sai)
    el.ondragend = () => {
        el.style.opacity = '1';
    };

    trashContainer.appendChild(el);
}

// Cho phép thả vào thùng
function allowDrop(event) {
    event.preventDefault();
}

// Xử lý khi thả rác vào thùng
function drop(event, binType) {
    event.preventDefault();
    
    const dataString = event.dataTransfer.getData("text/plain");
    if (!dataString) return;

    const data = JSON.parse(dataString);
    const trashElement = document.getElementById(data.elementId);

    if (!trashElement) return;

    if (data.type === binType) {
        score += 10;
        showFloatingText(event.clientX, event.clientY, "+10", "green");
    } else {
        score -= 5;
        if (score < 0) score = 0;
        showFloatingText(event.clientX, event.clientY, "Sai rồi! -5", "red");
    }

    scoreEl.innerText = score;
    trashElement.remove();

    itemsRemaining--;
    remainingEl.innerText = itemsRemaining;

    if (itemsRemaining === 0) {
        endGame();
    }
}

// Hiệu ứng chữ bay lên
function showFloatingText(x, y, text, color) {
    const el = document.createElement('div');
    el.classList.add('floating-score');
    el.innerText = text;
    el.style.color = color;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 1000);
}

// Hàm kết thúc game
function endGame() {
    setTimeout(() => {
        finalScoreEl.innerText = score;
        modal.style.display = 'flex';
    }, 500);
}

// Tự động chạy game lần đầu
initGame();