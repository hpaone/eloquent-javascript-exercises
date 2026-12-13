const box = {
	locked: true,
	unlock() { this.locked = false; },
	lock() { this.locked = true; },

	// Remember, is convention to denote private objects with an underline
	_content: [],

	get content() {
		if (this.locked) throw new Error('Locked!');
		return this._content;
	}
};

function withBoxUnlocked(body) {
	let locked = box.locked;
	box.unlock();
	try { body(); }
	finally { if (locked) box.lock(); }
}

withBoxUnlocked(function() {
	box.content.push('gold piece');
});

try {
	withBoxUnlocked(function() {
		throw new Error('Pirates on the horizon! Abort!');
	});
} catch (e) { console.log('Error raised:' + e); }
console.log(box.locked);
