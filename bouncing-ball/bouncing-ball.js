function makeBox(width, height) {
	let box = document.createElement('div');
	box.style.width = width + 'px';
	box.style.height = height + 'px';
	box.style.stroke = 'blue';
	box.style.outline = 'thick solid #000000';
	document.body.appendChild(box);
	return box;
}

function makeBall() {
	let ball = document.createElement('canvas');
	ball.setAttribute('width', '500');
	ball.setAttribute('height', '500');
	return ball;
}

function drawBox(width, height) {
	beginPath();
}

function drawBall(x, y, cx, width) {
	cx.beginPath();
	cx.arc(x, y, width, 0, 7);
	cx.fillStyle = 'blue';
	cx.fill();
}

function animateBall(ball, x, y, radius, boxWidth, boxHeight) {
	cx = ball.getContext('2d');
	let lastTime = null;
	let changeVert = false;
	let changeHori = false;
	function animate(time) {
		if (lastTime != null) {
			let timeStep = Math.min(time - lastTime, 100) / 1000;
			if (y <= boxHeight && !changeVert) {
				if (y == boxHeight - radius) changeVert = true;
				y++;
			}
			else {
				y--
				if (y - radius == 0) changeVert = false;
			}

			if (x <= boxWidth && !changeHori) {
				if (x == boxWidth - radius) changeHori = true;
				x++;
			}
			else {
				x--
				if (x - radius == 0) changeHori = false;
			}

			drawBall(x, y, cx, radius);
			setTimeout( () => {
				let clear = (radius * 2);
				cx.clearRect(x - radius, y - radius, clear, clear)
			}, timeStep);
		}
		lastTime = time;
		requestAnimationFrame(animate);
	}
	requestAnimationFrame(animate);
}

let height = 100, width = 50;
let box = makeBox(width, height);
let ball = makeBall();
box.appendChild(ball);
animateBall(ball, 0, 0, 10, width, height);
