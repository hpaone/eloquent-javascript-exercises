/* My solution:
*  const hasOwnProperty_symb = Symbol('hasOwnProperty');
*  let map = { one: true, two: true, [hasOwnProperty_symb]: true };
*  console.log(map.hasOwnProperty('one'));
*/

// The book's solution

let map = { one: true, two: true, hasOwnProperty: true };
console.log(Object.prototype.hasOwnProperty.call(map, 'one'));
