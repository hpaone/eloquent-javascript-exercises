const { readFile, lstat, readdir } = require('fs').promises;
const path = require('path');

function parseFlags(args) {
	let flags = { fileName: false };
	let i = 0;
	for (; args[i][0] == '-'; i++) {
		switch (args[i].slice(1)) {
			case 'n':
				flags.fileName = true;
				break;
		}
	}
	return [flags, i + 2];
}

function recursiveGrep(files) {
	files.forEach(f => {
		lstat(f).then(stat => {
			if (stat.isDirectory()) {
				readdir(f)
					.then(children => 
						recursiveGrep(children.map(c => path.join(f, c))))
					.catch(e => { if (e) throw e });
			} else grepFile(f);
		}).catch (e => { if (e) throw e });
	});
}

function grepFile(file) {
	readFile(file, 'utf8')
		.then(txt => {
			txt.match(regex).forEach(match => {
				match.replace('\n', '');
				if (flags.fileName) process.stdout.write(`${file}: `);
				process.stdout.write(match);
			});
		}).catch(err => { if (err) process.stdout.write(''); });
}

let [flags, expr_index] = parseFlags(process.argv.slice(2));
let regex = new RegExp(`.?(${process.argv[expr_index]}).+?\n`, 'g');
let files = process.argv.slice(expr_index + 1);
recursiveGrep(files);
