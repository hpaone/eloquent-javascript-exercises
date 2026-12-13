function every_loop(arr, test_func) {
	for (let elem of arr) {
		if (!test_func(elem)) return false;
	}
	return true;
}

// Book solution, flips the some method to find one instance where it returns
// false.
function every_some2(arr, test_func) {
	return !array.some(elem => !test_func(elem));
}

// My solution, uses recursion to individually test every element (much worse)
function every_some(arr, test_func) {
	if (arr.length - 1 < 0 ) return true;
	// Make an array of one element to use some
	elem = [arr.pop()];

	if (elem.some(test_func)) 
		return every_some(arr, test_func);
	return false;
}

arr_true = [1, 1, 1, 1];
arr_false = [1, 1, 0, 1];

console.log('Test with loops:');
console.log('Should be true:', every_loop(arr_true, elem => elem == 1));
console.log('Should be false', every_loop(arr_false, elem => elem == 1));

console.log('Test with some:');
console.log('Should be true', every_some(arr_true, elem => elem == 1));
console.log('Should be false', every_some(arr_false, elem => elem == 1));
