nested_arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(
	nested_arr.reduce((arr_flat, sub_arr) => arr_flat.concat(sub_arr))
);
