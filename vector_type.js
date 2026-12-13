class Vec {
	constructor(x, y) {
		this.x = x;
		this.y = y;
	}

	get length() {
		return Math.sqrt((this.x * this.x) + (this.y * this.y));
	}

	get X() { return this.x; }
	get Y() { return this.y; }

	set X(x) { this.x = x; }
	set Y(y) { this.y = y; }

	plus(vec) {
		let res_x = this.x + vec.x;
		let res_y = this.y + vec.y;
		return new Vec(res_x, res_y);
	}
	minus(vec) {
		let res_x = this.x - vec.x;
		let res_y = this.y - vec.y;
		return new Vec(res_x, res_y);
	}
}

let vec1 = new Vec(3, 4);
let vec2 = new Vec(4, 3);

console.log("Length:", vec1.length);
console.log("Sum:", vec1.plus(vec2));
console.log("Subtraction:", vec1.minus(vec2));
