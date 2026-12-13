/*  Alternatvie solution:
*	function arrayToList(arr) {
*		let list = null;
*		for (let i = 0; i < arr.length; i++) 
*			list = { value: array[i], rest: list };
*		return list;
*	}
*/

function arrayToList(arr) {
	let list = { value: arr[0], rest: null };
	for (let i = 1; i < arr.length; i++) {
		let elem = { value: arr[i], rest: null };
		if (i == 1)  {
			list.rest = elem;
			continue;
		}
		next = list.rest;
		while (true) {
			if (next.rest == null)
				break;
			next = next.rest;
		}
		next.rest = elem;
	}
	return list;
}

function listToArray(list) {
	arr = [];
	let elem = list;
	while (elem != null) {
		arr.push(elem.value);
		elem = elem.rest;
	}
	return arr;
}

function prepend(elem, list) {
	return { value: elem, rest: list };
}

function nth(list, pos) {
	let elem = list;
	for (count = 0; elem != null; count++) {
		if (count == pos) break;
		elem = elem.rest;
	}
	return elem.value || "Out of range";
}

function nth_recursive(list, pos) {
	if (--pos >= 0) {
		if (!list.rest) return "Out of Range";
		return nth_recursive(list.rest, pos);
	}
	return list.value;
}

/* console.log will stop showing nested objects after the third one, but the
 * functions are working as intended. One way to check is to use the listToArray
 * method.
*/ 

arr = [1, 2, 3, 4, 5];
list = arrayToList(arr);
console.log("List from array:", list);
console.log("Array from list:", listToArray(list));
console.log("Prepend to list:", prepend(0, list));
console.log("Element at the 4th position:", nth(list, 4));
console.log("Element at the 4th position with recursion:", 
			nth_recursive(list, 4));
