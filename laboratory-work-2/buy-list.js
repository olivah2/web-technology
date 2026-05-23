const productInput = document.getElementById('productInput');
const addProductBtn = document.getElementById('addProductBtn');
const productsList = document.getElementById('productsList');
const notBoughtStats = document.getElementById('notBoughtStats');
const boughtStats = document.getElementById('boughtStats');

let products = JSON.parse(localStorage.getItem('products')) || [
    {
        id: 1,
        name: 'Помідори',
        count: 2,
        bought: true
    },
    {
        id: 2,
        name: 'Печиво',
        count: 2,
        bought: false
    },
    {
        id: 3,
        name: 'Сир',
        count: 1,
        bought: false
    }
];

function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

function showProducts() {
    productsList.innerHTML = '';

    products.sort(function (a, b) {
        return a.bought - b.bought;
    });

    for (let product of products) {

        const productDiv = document.createElement('div');
        productDiv.className = 'product';

        const name = document.createElement('span');
        name.className = 'product-name';
        name.textContent = product.name;

        if (product.bought === true) {
            name.classList.add('done');
        }

        if (product.bought === false) {
            name.onclick = function () {
                editName(product.id);
            };
        }

        const count = document.createElement('div');

        if (product.bought === true) {
            count.className = 'count centering-count';

            count.innerHTML = `
                <span>${product.count}</span>
            `;
        } else {

            count.className = 'count';

            count.innerHTML = `
                <button class="minus" data-tooltip="Зменшити">-</button>
                <span>${product.count}</span>
                <button class="plus" data-tooltip="Збільшити">+</button>
            `;

            const minusBtn = count.querySelector('.minus');
            const plusBtn = count.querySelector('.plus');

            // Якщо 1 — кнопку мінус блокуємо
            if (product.count === 1) {
                minusBtn.disabled = true;
            }

            minusBtn.onclick = function () {
                minusProduct(product.id);
            };

            plusBtn.onclick = function () {
                plusProduct(product.id);
            };
        }

        const actions = document.createElement('div');
        actions.className = 'actions';

        const statusBtn = document.createElement('button');

        statusBtn.setAttribute('data-tooltip', 'Статус');

        if (product.bought === true) {
            statusBtn.textContent = 'Не куплено';
        } else {
            statusBtn.textContent = 'Куплено';
        }

        statusBtn.onclick = function () {
            changeStatus(product.id);
        };

        actions.appendChild(statusBtn);

        if (product.bought === false) {

            const deleteBtn = document.createElement('button');

            deleteBtn.className = 'delete';
            deleteBtn.textContent = 'x';

            deleteBtn.setAttribute('data-tooltip', 'Видалити');

            deleteBtn.onclick = function () {
                deleteProduct(product.id);
            };

            actions.appendChild(deleteBtn);
        }

        productDiv.appendChild(name);
        productDiv.appendChild(count);
        productDiv.appendChild(actions);

        productsList.appendChild(productDiv);
    }

    showStats();
    saveProducts();
}

function addProduct() {

    const name = productInput.value;

    if (name.trim() === '') {
        return;
    }

    const newProduct = {
        id: Date.now(),
        name: name,
        count: 1,
        bought: false
    };

    products.push(newProduct);
    productInput.value = '';
    productInput.focus();
    showProducts();
}

function deleteProduct(id) {

    products = products.filter(function (product) {
        return product.id !== id;
    });

    showProducts();
}

function changeStatus(id) {

    const product = products.find(function (product) {
        return product.id === id;
    });

    product.bought = !product.bought;
    showProducts();
}

function plusProduct(id) {

    const product = products.find(function (product) {
        return product.id === id;
    });

    product.count = product.count + 1;
    showProducts();
}

function minusProduct(id) {

    const product = products.find(function (product) {
        return product.id === id;
    });

    if (product.count > 1) {
        product.count = product.count - 1;
    }

    showProducts();
}

function editName(id) {

    const product = products.find(function (product) {
        return product.id === id;
    });

    const newName = prompt(
        'Введіть нову назву товару',
        product.name
    );

    if (newName !== null && newName.trim() !== '') {
        product.name = newName;
    }

    showProducts();
}

function showStats() {

    notBoughtStats.innerHTML = '';
    boughtStats.innerHTML = '';

    for (let product of products) {

        const badge = document.createElement('div');

        badge.className = 'badge-item';

        badge.innerHTML =
            product.name +
            ' <span>' +
            product.count +
            '</span>';

        if (product.bought === true) {

            badge.classList.add('done');

            boughtStats.appendChild(badge);

        } else {

            notBoughtStats.appendChild(badge);
        }
    }
}

addProductBtn.onclick = addProduct;

productInput.onkeydown = function (event) {

    if (event.key === 'Enter') {
        addProduct();
    }
};

showProducts();
