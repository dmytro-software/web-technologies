
const STORAGE_KEY = 'buyListState';

const defaultProducts = [
    { id: 1, name: 'Помідори', amount: 2, isBought: false },
    { id: 2, name: 'Печиво', amount: 2, isBought: false },
    { id: 3, name: 'Сир', amount: 1, isBought: false }
];

let products = [];

try {
    const saved = localStorage.getItem(STORAGE_KEY);
    products = saved ? JSON.parse(saved) : defaultProducts;
} catch (e) {
    products = defaultProducts;
}


const saveState = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    render();
};

const productInput = document.getElementById('product-input');
const addBtn = document.querySelector('.add-btn');
const leftColumn = document.querySelector('.left-column');
const boxRemaining = document.querySelectorAll('.right-column .box')[0];
const boxBought = document.querySelectorAll('.right-column .box')[1];

function render() {
   
    document.querySelectorAll('.product').forEach(el => el.remove());

   
    boxRemaining.innerHTML = '<h2>Залишилось продуктів</h2>';
    boxBought.innerHTML = '<h2>Куплено</h2>';

    products.forEach(product => {
      
        const prodDiv = document.createElement('div');
        prodDiv.className = 'product';

      
        const nameSpan = document.createElement('span');
        nameSpan.className = 'product-name';
        nameSpan.textContent = product.name;
        
     
        if (product.isBought) {
            nameSpan.style.textDecoration = 'line-through';
        } else {
           
            nameSpan.style.cursor = 'pointer';
            nameSpan.addEventListener('click', () => {
                const input = document.createElement('input');
                input.type = 'text';
                input.value = product.name;
                input.style.width = '120px';
                
            
                input.addEventListener('blur', () => {
                    const newName = input.value.trim();
                    if (newName !== '') {
                        product.name = newName;
                    }
                    saveState();
                });
                
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') 
                        input.blur();
                });

                prodDiv.replaceChild(input, nameSpan);
                input.focus();
            });
        }
        prodDiv.appendChild(nameSpan);

      
        if (!product.isBought) {
            const counterDiv = document.createElement('div');
            counterDiv.className = 'counter';

            const minusBtn = document.createElement('button');
            minusBtn.className = 'minus';
            minusBtn.textContent = '-';
            minusBtn.dataset.tooltip = 'Зменшити';
            
            if (product.amount <= 1) {
                minusBtn.disabled = true;
                minusBtn.style.opacity = '0.5';
                minusBtn.style.cursor = 'not-allowed';
            }
            minusBtn.addEventListener('click', () => {
                if (product.amount > 1) {
                    product.amount--;
                    saveState();
                }
            });

            const amountSpan = document.createElement('span');
            amountSpan.className = 'amount';
            amountSpan.textContent = product.amount;

            const plusBtn = document.createElement('button');
            plusBtn.className = 'plus';
            plusBtn.textContent = '+';
            plusBtn.dataset.tooltip = 'Збільшити';
            plusBtn.addEventListener('click', () => {
                product.amount++;
                saveState();
            });

            counterDiv.appendChild(minusBtn);
            counterDiv.appendChild(amountSpan);
            counterDiv.appendChild(plusBtn);
            prodDiv.appendChild(counterDiv);
        }

      
        const buyBtn = document.createElement('button');
        buyBtn.textContent = product.isBought ? 'Не куплено' : 'Куплено';
        buyBtn.style.marginLeft = 'auto'; 
        buyBtn.style.padding = '5px 10px';
        buyBtn.style.cursor = 'pointer';
        buyBtn.addEventListener('click', () => {
            product.isBought = !product.isBought;
            saveState();
        });
        prodDiv.appendChild(buyBtn);

      
        if (!product.isBought) {
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '×';
            deleteBtn.dataset.tooltip = 'Видалити';
            deleteBtn.addEventListener('click', () => {
                products = products.filter(p => p.id !== product.id);
                saveState();
            });
            prodDiv.appendChild(deleteBtn);
        }

        leftColumn.appendChild(prodDiv);

       
        const statItem = document.createElement('span');
        statItem.className = 'product-item';
        statItem.innerHTML = `${product.name} <span class="badge-number">${product.amount}</span>`;
        
        if (product.isBought) {
            statItem.style.textDecoration = 'line-through';
            boxBought.appendChild(statItem);
        } else {
            boxRemaining.appendChild(statItem);
        }
    });
}


function addNewProduct() {
    const name = productInput.value.trim();
    if (name) {
        products.push({ id: Date.now(),  name: name, amount: 1, });
        productInput.value = ''; 
        saveState(); 
    }
    productInput.focus();
}

addBtn.addEventListener('click', addNewProduct);
productInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addNewProduct();
    }
});

render();