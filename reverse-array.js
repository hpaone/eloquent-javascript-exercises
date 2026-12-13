function reverse_array(arr) {
	let arr_reversed = [], j = 0;
	for (let i = arr.length - 1; i >= 0; i--) {
		arr_reversed[j] = arr[i];
		j++;
	}
	return arr_reversed;
}

function reverse_arrayInPlace(arr) {
	let arr_pairs = Math.floor(arr.length / 2);
	let i = arr.length - 1, j = 0;
	for (let n = 0; n < arr_pairs; n++) {
		let tmp = arr[j]
		arr[j] = arr[i];
		arr[i] = tmp;
		i--; j++;
	}
	return arr;
}

test_arr = [0, 1, 2, 3, 4, 5];
console.log("Reverse with copy: ", reverse_array(test_arr));
console.log("Reverse in place:", reverse_arrayInPlace(test_arr));
