const productInput = document.getElementById('product-input');
const addBtn = document.getElementById('add-btn');
const productList = document.getElementById('product-list');

// Load saved products from localStorage
let products = JSON.parse(localStorage.getItem('products')) || [];

// Save products array to localStorage
function saveProducts() {
  localStorage.setItem('products', JSON.stringify(products));
}

// Render products to the list
function renderProducts() {
  productList.innerHTML = '';
  products.forEach((product, index) => {
    const li = document.createElement('li');

    if (product.isEditing) {
      // Editable input field
      const input = document.createElement('input');
      input.type = 'text';
      input.value = product.name;
      input.className = 'edit-input';

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          finishEditing(index, input.value.trim());
        }
        if (e.key === 'Escape') {
          cancelEditing(index);
        }
      });

      input.addEventListener('blur', () => {
        finishEditing(index, input.value.trim());
      });

      li.appendChild(input);
      input.focus();
    } else {
      // Display product name
      const spanName = document.createElement('span');
      spanName.className = 'product-name';
      spanName.textContent = product.name;
      li.appendChild(spanName);

      // Edit icon
      const editBtn = document.createElement('span');
      editBtn.className = 'icon-btn';
      editBtn.title = 'Edit product';
      editBtn.textContent = '✏️';
      editBtn.addEventListener('click', () => startEditing(index));
      li.appendChild(editBtn);

      // Delete icon
      const deleteBtn = document.createElement('span');
      deleteBtn.className = 'icon-btn';
      deleteBtn.title = 'Delete product';
      deleteBtn.textContent = '🗑️';
      deleteBtn.addEventListener('click', () => deleteProduct(index));
      li.appendChild(deleteBtn);
    }

    productList.appendChild(li);
  });
}

// Add new product
function addProduct() {
  const newProduct = productInput.value.trim();
  if (!newProduct) {
    alert('Please enter a product name!');
    return;
  }
  products.push({ name: newProduct, isEditing: false });
  saveProducts();
  renderProducts();
  productInput.value = '';
  productInput.focus();
}

// Start editing a product
function startEditing(index) {
  products[index].isEditing = true;
  renderProducts();
}

// Finish editing a product
function finishEditing(index, newName) {
  if (newName) {
    products[index].name = newName;
  }
  products[index].isEditing = false;
  saveProducts();
  renderProducts();
}

// Cancel editing (keep old name)
function cancelEditing(index) {
  products[index].isEditing = false;
  renderProducts();
}

// Delete a product
function deleteProduct(index) {
  if (confirm(`Delete product "${products[index].name}"?`)) {
    products.splice(index, 1);
    saveProducts();
    renderProducts();
  }
}

// Event listeners
addBtn.addEventListener('click', addProduct);
productInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addProduct();
});

// Initial render
renderProducts();
