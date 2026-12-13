let trail_size = 100;
function renderBlock(x, y, color) {
	let block = document.createElement('div');
	block.style.background = color;
	block.style.width = '15px';
	block.style.height = '15px';
	block.style.position = 'absolute';
	block.style.left = x + 'px';
	block.style.top = y + 'px';
	document.body.appendChild(block);
	setTimeout(() => { block.remove() }, trail_size);
	return block
}

let last_pos, x, y;
let colors = [ 'magenta', 'blue', 'black',
			   'gray', 'silver', 'maroon', 
			   'red', 'purple', 'fuchsia', 
			   'green', 'lime', 'yellow', 
			   'navy', 'teal', 'aqua' ];

window.addEventListener('mousemove', event => {
	if (!last_pos) last_pos = { x: event.clientX, y: event.clientY };
	if (last_pos.x > event.clientX) x = event.clientX + 5;
	else x = event.clientX - 10;
	if (last_pos.y > event.clientY) y = event.clientY + 5; 
	else y = event.clientY - 10;
	last_pos = { x: event.clientX, y: event.clientY };
	let index = Math.floor(Math.random() * 15);
	renderBlock(x, y, colors[index]);
})
