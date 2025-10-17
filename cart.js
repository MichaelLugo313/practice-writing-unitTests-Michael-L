// Shopping cart module
// Cart is an array of objects: [{ name: string, quantity: number }, ...]

// Adds an item to the cart or updates its quantity if it already exists
function addItem(cart, item, quantity) {
  // Input validation
  if (!Array.isArray(cart)) return [];
  if (typeof item !== 'string' || item.trim() === '') return cart;
  if (typeof quantity !== 'number' || quantity <= 0 || !Number.isInteger(quantity)) return cart;

  // Create a new cart copy to avoid mutating the original
  const newCart = [...cart];

  // Check if item already exists
  const existingItem = newCart.find(entry => entry.name === item);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    newCart.push({ name: item, quantity });
  }

  return newCart;
}

// Removes an item from the cart by name
function removeItem(cart, item) {
  // Input validation
  if (!Array.isArray(cart)) return [];
  if (typeof item !== 'string' || item.trim() === '') return cart;

  // Return a new array excluding the item
  return cart.filter(entry => entry.name !== item);
}

// Returns the total number of items (sum of quantities) in the cart
function getTotalItems(cart) {
  // Input validation
  if (!Array.isArray(cart)) return 0;

  // Sum quantities of all items
  return cart.reduce((total, entry) => {
    if (typeof entry.quantity === 'number' && entry.quantity >= 0) {
      return total + entry.quantity;
    }
    return total;
  }, 0);
}

module.exports = { addItem, removeItem, getTotalItems };