function range(beg, end, step = 1) {
	let num_range = [], step_neg = false;
	if (step < 0) step_neg = true;
	for (let i = beg ;; i += step) {
		num_range.push(i);
		if (step_neg && i <= end) break;
		if (!step_neg && i >= end) break;
	}
	return num_range;
}

function sum (num_range) {
	let sum = 0;
	for (let num of num_range) sum += num;
	return sum;
}

console.log(sum(range(1, 10)));
console.log(range(1, 10, 2));
console.log(range(5, 2, -1));
