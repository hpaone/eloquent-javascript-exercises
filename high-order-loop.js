function highOrderLoop(val, test, update, body) {
	while(test(val)) {
		body(val);
		val = update(val);
	}
}

console.log('Test 1:');
highOrderLoop(3, n => n > 0, n => n - 1, console.log);
console.log('Test 2:');
highOrderLoop(0, (val) => val < 10, (val) => ++val, console.log);
