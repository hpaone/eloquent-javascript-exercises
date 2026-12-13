function byTagName(node, name) {
	let descendant = [];
	if (name.toUpperCase() == node.nodeName) descendant.push(node)
	Array.from(node.childNodes).forEach(c => {
		if (c.children) {
			let children = byTagName(c, name);
			if (children) children.forEach(e => descendant.push(e));
		}
	});
	return descendant;
}

console.log(byTagName(document.body, 'h1').length);
console.log(byTagName(document.body, 'span').length);
let para = document.querySelector('p');
console.log(byTagName(para, 'span').length);
