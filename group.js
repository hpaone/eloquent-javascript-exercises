class Group {
	constructor() {
		this.members = [];
	}

	add(elem) {
		if (!this.has(elem)) this.members.push(elem);
	}

	has(elem) { return this.members.includes(elem); }

	delete(elem) {
		let elem_pos = this.members.indexOf(elem);
		return (elem_pos == -1) ? null : this.members.splice(elem_pos, 1);
	}

	static from(iter_obj) {
		let group = new Group();
		for (let elem of iter_obj) group.add(elem);
		return group;
	}

	[Symbol.iterator]() {
		return new GroupIterator(this);
	}
}

class GroupIterator {
	constructor(group) {
		this.members = group.members;
		this.index = 0;
	}

	next() {
		if (!this.members[this.index]) {
			return { done: true };
		}
		return { value: this.members[this.index++], done: false };
	}

}

let group = Group.from([10, 20]);
console.log('Group after init:', group)
console.log('Has 10?', group.has(10));
console.log('Has 30?', group.has(30));
group.delete(10);
console.log('Still has 10?', group.has(10));
console.log('Group after a delete:', group)

console.log("Iterating over ['a', 'b', 'c']:")
for (let val of Group.from(['a', 'b', 'c'])) console.log(val);
