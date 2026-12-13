let fieldset = document.querySelector('fieldset');
fieldset.style.position = 'absolute'

function nextGen(grid) {
	let neighbours = [], changed = [], live = 0;	
	for (let i = 0; i < grid.length; i++) {
		for (let j = 0; j < grid[i].length; j++) {
			neighbours.push(grid[i][j + 1]);
			neighbours.push(grid[i][j - 1]);
			if (i < grid.length - 1) {
				neighbours.push(grid[i + 1][j]);
				neighbours.push(grid[i + 1][j + 1]);
				neighbours.push(grid[i + 1][j - 1]);
			}
			if (i > 0) {
				neighbours.push(grid[i - 1][j]);
				neighbours.push(grid[i - 1][j + 1]);
				neighbours.push(grid[i - 1][j - 1]);
			}
			neighbours.filter(n => {
				if (n) return n;
			}).forEach(n => {
				if (n.firstChild.checked) live++;
			});
			if (grid[i][j].firstChild.checked) {
				if (live < 2 || live > 3) changed.push(grid[i][j]);
			} else if (live == 3) changed.push(grid[i][j]);
			neighbours = [];
			live = 0;
		}
	}
	changed.forEach(c => {
		if (c.firstChild.checked) c.firstChild.checked = false;
		else c.firstChild.checked = true;
	});
}

function makeGrid(height, width) {
	let grid = [], row = [], x = 0, y = 30;
	let button = document.createElement('button');
	for (let i = 0; i < height; i++) {
		for (let j = 0; j < width; j++) {
			let cell = makeCell(`${i}, ${j}`);
			cell.style.left = x + 'px';
			cell.style.top = y + 'px';
			fieldset.appendChild(cell);
			row.push(cell);
			x += 100;
		}
		grid.push(row);
		row = [];
		x = 0;
		y += 50;
	}
	fieldWidth = 100 * width;
	fieldHeight = 50 * height;
	fieldset.style.width = fieldWidth + 'px';
	fieldset.style.height = fieldHeight + 'px';
	button.style.position = 'absolute';
	button.style.left = (fieldWidth / 2) - 40 + 'px';
	button.style.top = (fieldHeight + 50) + 'px';
	button.innerHTML = 'Advance Generation';
	button.addEventListener('click', () => nextGen(grid));
	document.body.appendChild(button);
	return grid;
}

function makeCell(name) {
	let nodeName = document.createTextNode(name);
	let div = document.createElement('div');
	let input = document.createElement('input');
	let label = document.createElement('label');
	div.style.position = 'absolute';
	input.id = name;
	if (Math.random() > 0.4) input.checked = true;
	input.name = name;
	input.type = 'checkbox';
	label.for = name;
	label.appendChild(nodeName);

	div.appendChild(input);
	div.appendChild(label);
	return div;
}

let grid = makeGrid(5, 5);
