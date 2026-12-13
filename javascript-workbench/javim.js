const editor = document.body.getElementsByTagName('textarea')[0];
const outputArea = document.body.getElementsByTagName('p')[0];
const buttons = document.getElementsByTagName('button');
const compileButton = buttons[0];
const optionsButton = buttons[1];
let mode = 'normal';

console.logs = [];
console.stdlog = console.log.bind(console);
console.log = function() {
	console.logs.push(Array.from(arguments));
	console.stdlog.apply(console, arguments);
}

function compile(event) {
	let output = eval(editor.value);
	if (!output) output = '';
	console.logs.forEach(log => {
		output += `${log}<br>`;
	})
	outputArea.innerHTML = output;
	console.logs.length = 0; 
}

function javim(ev) {
	switch (mode) {
		case 'normal':
			event.preventDefault();
			normal(ev);
			break;
		case 'insert':
			insert(ev);
			break;
	}
}

function insertStr(str, amount) {
	let startToCursor = editor.value.slice(0, editor.selectionStart);
	let cursorToEnd = editor.value.slice(editor.selectionStart);
	startToCursor += str.repeat(amount);
	editor.value = startToCursor + cursorToEnd;
	editor.selectionStart += amount;
}

function insert(ev) {
	let symb = ['{', '[', '('];
	switch (true) {
		case (ev.key == 'Tab'):
			event.preventDefault();
			insertStr(' ', 4);
			break;
		case (symb.includes(ev.key)):
			event.preventDefault();
			let amount;
			if (ev.key == '{') {
				insertStr('{\n', 1);
				insertStr(' ', 4);
				insertStr('\n}', 1);
				amount = 2;
			} else {
				if (ev.key == '(') {
					insertStr('(', 1);
					insertStr(')', 1);
				} else {
					insertStr('[', 1);
					insertStr(']', 1);
				}
				if (nested) editor.selectionStart--;
				else editor.selectionStart -= --previousCursor;
			}
			break;
	}
	editor.selectionEnd = editor.selectionStart;
	previousCursor = editor.selectionStart;
}

function normal(ev) {
	let count = 0;
	switch (ev.key) {
		case 'l':
			editor.selectionStart++;
			break;
		case 'h':
			editor.selectionStart--;
			break;
		case 'k':
			for (let i = editor.selectionStart - 1; i > 0; i--) {
				if (editor.value[i] == '\n') break;
				count++;
			}
			count = editor.selectionStart - count;
			editor.selectionStart -= count; 
			break;
		case 'j':
			for (let i = editor.selectionStart - 1; 
				i < editor.value.length; i++) {
					if (editor.value[i] == '\n') break;
					count++;
			}
			console.stdlog(count, editor.selectionStart);
			count = count + editor.selectionStart;
			editor.selectionStart += count;
			break;
			
	}
	editor.selectionEnd = editor.selectionStart;
}

editor.focus();
compileButton.addEventListener('click', event => compile(event));
window.addEventListener('keydown', event => {
	console.stdlog(editor.selectionStart);
	switch (event.key) {
		case 'i':
			if (mode != 'insert') event.preventDefault();
			mode = 'insert';
			break;
		case 'v':
			mode = 'visual';
			break;
		case 'Escape':
			mode = 'normal';
	}
	javim(event);
});
