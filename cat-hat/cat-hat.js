let cat = document.querySelector('#cat');
let hat = document.querySelector('#hat');

let angle = 0;
let lastTime = null;
function animate(time) {
	if (lastTime != null) angle +=  (time - lastTime) * 0.001;
	lastTime = time;
	cat.style.top = (Math.sin(angle) * 40 + 40) + 'px';
	cat.style.left = (Math.cos(angle) * 40 + 230) + 'px';
	hat.style.top = (Math.cos(angle + Math.PI) * 40 + 40) + 'px';
	hat.style.left = (Math.sin(angle + Math.PI) * 40 + 230) + 'px';
	requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
