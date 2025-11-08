// Array para armazenar os itens do pedido
let orderItems = [];

// Função para adicionar item ao pedido
function addToOrder(itemName, price) {
    orderItems.push({ name: itemName, price: price });
    updateOrderDisplay();
    playPersonaSound();
}

// Função para atualizar a exibição do pedido
function updateOrderDisplay() {
    const orderList = document.getElementById('order-items');
    const totalAmount = document.getElementById('total-amount');
    
    // Limpa a lista atual
    orderList.innerHTML = '';
    
    // Adiciona cada item do pedido
    orderItems.forEach((item, index) => {
        const itemElement = document.createElement('div');
        itemElement.className = 'order-item';
        itemElement.innerHTML = `
            <span>${item.name}</span>
            <span>R$ ${item.price.toFixed(2)}
            <button onclick="removeItem(${index})" class="remove-btn">X</button>
        `;
        orderList.appendChild(itemElement);
    });
    
    // Atualiza o total
    const total = orderItems.reduce((sum, item) => sum + item.price, 0);
    totalAmount.textContent = total.toFixed(2);
    
    // Aplica desconto da Dark Hour se for meia-noite
    checkDarkHourDiscount();
}

// Função para remover item do pedido
function removeItem(index) {
    orderItems.splice(index, 1);
    updateOrderDisplay();
}

// Função para limpar o pedido
function clearOrder() {
    orderItems = [];
    updateOrderDisplay();
}

// Função para verificar desconto da Dark Hour
function checkDarkHourDiscount() {
    const now = new Date();
    const hours = now.getHours();
    const totalElement = document.getElementById('total-amount');
    const currentTotal = parseFloat(totalElement.textContent);
    
    if (hours === 0) { // Meia-noite - Dark Hour
        const discountedTotal = currentTotal * 0.5; // 50% de desconto
        totalElement.innerHTML = `<span style="color: #ff0000">${discountedTotal.toFixed(2)}</span>`;
        document.querySelector('.dark-hour').style.display = 'block';
    } else {
        document.querySelector('.dark-hour').style.display = 'none';
    }
    
    console.log(sounds[Math.floor(Math.random() * sounds.length)]);
}

// Verifica Dark Hour a cada minuto
setInterval(checkDarkHourDiscount, 60000);

// Inicializa a verificação da Dark Hour
checkDarkHourDiscount();
