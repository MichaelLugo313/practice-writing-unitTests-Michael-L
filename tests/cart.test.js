const { addItem, removeItem, getTotalItems } = require('../cart');

describe('Shopping Cart Module', () => {
  // Positive Tests
  describe('addItem', function() {
    test('should add a new item to an empty cart', () => {
      const cart = [];
      const result = addItem(cart, 'Apple', 2);
      expect(result).toEqual([{ name: 'Apple', quantity: 2 }]);
    });

    test('should add quantity to an existing item', () => {
      const cart = [{ name: 'Apple', quantity: 2 }];
      const result = addItem(cart, 'Apple', 3);
      expect(result).toEqual([{ name: 'Apple', quantity: 5 }]);
    });

    test('should add multiple different items', () => {
      const cart = [{ name: 'Apple', quantity: 2 }];
      const result = addItem(cart, 'Banana', 1);
      expect(result).toEqual([
        { name: 'Apple', quantity: 2 },
        { name: 'Banana', quantity: 1 }
      ]);
    });
  });

  describe('removeItem', () => {
    test('should remove an existing item', () => {
      const cart = [
        { name: 'Apple', quantity: 2 },
        { name: 'Banana', quantity: 1 }
      ];
      const result = removeItem(cart, 'Apple');
      expect(result).toEqual([{ name: 'Banana', quantity: 1 }]);
    });

    test('should return unchanged cart if item not found', () => {
      const cart = [{ name: 'Apple', quantity: 2 }];
      const result = removeItem(cart, 'Banana');
      expect(result).toEqual([{ name: 'Apple', quantity: 2 }]);
    });
  });

  describe('getTotalItems', () => {
    test('should return total quantity of items in cart', () => {
      const cart = [
        { name: 'Apple', quantity: 2 },
        { name: 'Banana', quantity: 3 }
      ];
      const result = getTotalItems(cart);
      expect(result).toBe(5);
    });

    test('should return 0 for empty cart', () => {
      const result = getTotalItems([]);
      expect(result).toBe(0);
    });
  });

  // Negative Tests
  describe('Negative Tests', () => {
    test('addItem should not add item with invalid name', () => {
      const cart = [{ name: 'Apple', quantity: 2 }];
      expect(addItem(cart, '', 1)).toEqual(cart); // Empty string
      expect(addItem(cart, null, 1)).toEqual(cart); // Null
      expect(addItem(cart, 123, 1)).toEqual(cart); // Non-string
    });

    test('addItem should not add item with invalid quantity', () => {
      const cart = [{ name: 'Apple', quantity: 2 }];
      expect(addItem(cart, 'Banana', -1)).toEqual(cart); // Negative
      expect(addItem(cart, 'Banana', 0)).toEqual(cart); // Zero
      expect(addItem(cart, 'Banana', '1')).toEqual(cart); // Non-number
      expect(addItem(cart, 'Banana', 1.5)).toEqual(cart); // Non-integer
    });

    test('addItem should return empty array for invalid cart', () => {
      expect(addItem(null, 'Apple', 2)).toEqual([]);
      expect(addItem(undefined, 'Apple', 2)).toEqual([]);
      expect(addItem('not an array', 'Apple', 2)).toEqual([]);
    });

    test('removeItem should not modify cart with invalid item', () => {
      const cart = [{ name: 'Apple', quantity: 2 }];
      expect(removeItem(cart, '')).toEqual(cart); // Empty string
      expect(removeItem(cart, null)).toEqual(cart); // Null
      expect(removeItem(cart, 123)).toEqual(cart); // Non-string
    });

    test('removeItem should return empty array for invalid cart', () => {
      expect(removeItem(null, 'Apple')).toEqual([]);
      expect(removeItem(undefined, 'Apple')).toEqual([]);
      expect(removeItem('not an array', 'Apple')).toEqual([]);
    });

    test('getTotalItems should return 0 for invalid cart', () => {
      expect(getTotalItems(null)).toBe(0);
      expect(getTotalItems(undefined)).toBe(0);
      expect(getTotalItems('not an array')).toBe(0);
    });
  });

  // Edge Cases
  describe('Edge Cases', () => {
    test('addItem with large quantity', () => {
      const cart = [];
      const result = addItem(cart, 'Apple', 1000000);
      expect(result).toEqual([{ name: 'Apple', quantity: 1000000 }]);
    });

    test('getTotalItems with large quantities', () => {
      const cart = [
        { name: 'Apple', quantity: 1000000 },
        { name: 'Banana', quantity: 2000000 }
      ];
      expect(getTotalItems(cart)).toBe(3000000);
    });

    test('addItem with item already in cart with large quantity', () => {
      const cart = [{ name: 'Apple', quantity: 1000000 }];
      const result = addItem(cart, 'Apple', 2000000);
      expect(result).toEqual([{ name: 'Apple', quantity: 3000000 }]);
    });

    test('removeItem from empty cart', () => {
      const cart = [];
      const result = removeItem(cart, 'Apple');
      expect(result).toEqual([]);
    });
  });
});
