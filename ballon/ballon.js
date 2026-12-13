let size = 50;
let balloon = document.body.getElementsByTagName('p')[0];
balloon.style.fontSize = size + 'px';
window.addEventListener('keydown', function handleInflate(event) {
	if (event.key == 'ArrowUp') size += 5;
	if (event.key == 'ArrowDown') size -= 5;
	if (size > 100) {
		let explosion = document.createElement('p')
		explosion.style.fontSize = size - 10 + 'px';
		explosion.appendChild(document.createTextNode('💥'));
		document.body.replaceChild(explosion, balloon);
		window.removeEventListener('keydown', handleInflate);
	}
	else balloon.style.fontSize = size + 'px';
});
