function asTabs(node) {
	let tabs = [];
	let divs = Array.from(node.childNodes).filter(e => {
		if (e.nodeName.toLowerCase() == 'div') return e;
	});
	divs.forEach(c => {
		let tab = document.createElement('button');
		c.style.display = 'none';
		let name = document.createTextNode(
			c.getAttribute('data-tabname'));
		tab.appendChild(name);
		tabs.push(tab);
		document.body.appendChild(tab);
		tab.addEventListener('click', () => {
			let found = false;
			tabs.forEach(t => t.style.color = '');
			divs.forEach(d => {
				if (c == d) {
					tab.style.color = 'blue';
					d.style.display = 'block';
					found = true;
				} else {
					d.style.display = 'none';
					if (!found) tab.style.color = '';
				}
			})
		});
	});
}
asTabs(document.querySelector('tab-panel'));
