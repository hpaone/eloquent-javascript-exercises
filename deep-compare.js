function deepEqual(A, B) {
	// Must test for null since typeof null returns 'object'
	if (A && B && (typeof A && typeof B) == 'object') {
		if (Object.keys(A).length != Object.keys(B).length)
			return false;
		let match = false;
		for (let propA in A) {
			for (let propB in B) {
				if (deepEqual(A[propA], B[propB])) match = true;
			}
			if (!match) return false;
			match = false;
		}
	} else return A === B;
	return true;
}

let obj = { here: { is: 'an' }, object: 2 };
console.log(deepEqual(obj, obj));
console.log(deepEqual(obj, { here: 1, object: 2 }));
console.log(deepEqual(obj, { here: { is: 'an' }, object: 2 }));
