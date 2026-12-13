function trapezoid(context, larger = 100, height = 50) {
	let x = 100;
	let y = 100;
	let smaller = larger / 2;
	function drawLine(x, y, size) {
		context.moveTo(x, y);
		context.lineTo(x + size, y);
	}
	context.beginPath();
	drawLine(x + x / 4, y, smaller);
	drawLine(x, y + height, larger);
	context.moveTo(x + x / 4, y);
	context.lineTo(x, y + height);
	context.moveTo((x + x / 4) + smaller, y);
	context.lineTo(x + larger, y + height);
	context.stroke();
}

function redDiamond(cx) {
	cx.beginPath();
	cx.fillStyle = 'red';
	cx.translate(250, 250);
	cx.rotate(45 * Math.PI / 180);
	cx.fillRect(50, 50, 50, 50);
}

function zigzag(cx) {
	let x = 250, y = 250;
	let zig = true;
	cx.beginPath();
	for (let i = 0; i < 6; i++) {
		y += 10;
		if (zig) {
			cx.moveTo(x, y);
			cx.lineTo(x + 100, y + 10);
			zig = false;
		} else {
			cx.moveTo(x, y + 10);
			cx.lineTo(x + 100, y);
			zig = true;
		}
	}
	cx.stroke();
}

function spiral(cx) {
	let x = 500, y = 400;
	cx.translate(x, y);
	cx.beginPath();

	x = 10; y = 10;
	for (let i = 1; i <= 100; i++){
		prev_x = x, prev_y = y;
		cx.rotate(Math.PI / 20);
		cx.moveTo(0, 0);
		cx.lineTo(x, y);
		cx.translate(x, y);
		x += i/100;
		y += i/100;
	}

	cx.stroke();
}

function yellowStar(cx, points, radius) {	
	let x = 0, y = 0;
	cx.beginPath();
	cx.translate(500, 400);

	for (let i = 1; i < points; i++) {
		cx.moveTo(x, y + 50);
		cx.quadraticCurveTo(0, 0, x + radius, y + 29);
		cx.rotate(60 * -Math.PI / 180);
	}
	cx.stroke();
	//cx.moveTo(x, y + 50);
	//cx.quadraticCurveTo(0, 0, x + radius, y + 30);

	//cx.rotate(59 * -Math.PI / 180);
	//cx.moveTo(x, y + 50);
	//cx.quadraticCurveTo(0, 0, x + radius, y + 30);
}

let canvas = document.createElement('canvas');
canvas.setAttribute('height', '1000px')
canvas.setAttribute('width', '2000px')
document.body.appendChild(canvas);
let context = canvas.getContext('2d');
//trapezoid(context);
//redDiamond(context);
//zigzag(context);
//spiral(context);
yellowStar(context, 7, 50);
