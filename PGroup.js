class PGroup {
	constructor(members) {
		this.members = members;
	}

	has(elem) { return this.members.includes(elem); }

	add(elem) {
		if (this.has(elem)) return this;
			return new PGroup(this.members.concat(elem));
	}

	delete(elem) {
		if (!this.has(elem)) return this;
		else return new PGroup(this.members.filter(e => e !== elem));
	}
}

PGroup.empty = new PGroup([]);

let a = PGroup.empty.add("a");
let ab = a.add("b");
let b = ab.delete("a");

console.log(b.has("b"));
console.log(a.has("b"));
console.log(b.has("a"));
