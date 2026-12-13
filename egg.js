let declared = [];

function nextExpr(prog) {
	let expr = '';
	let depth = 0;
	let char = '';
	let next_char = '';
	for (let i = 0; i < prog.length; i++) {
		char = prog[i];
		next_char = prog[i + 1];
		expr += char;
		if (char == '(') depth++;
		if (char == ')' && --depth == 0 
			&& next_char == ',') {
			break;
		}
	}
	if (depth != 0) throw new Error('Missing )');
	return expr;
}

function compileExpr(expr) {
	expr = expr.replace(/[\t\n]/g, '');
	let parsed_expr = parseExpr(expr);
	op = parsed_expr[0].trim();
	args = parsed_expr[1];
	if (declared.includes(op)) {
		let body = `${op}(`;
		body += args.reduce((curr, next) => 
			`${parse(curr)}, ${parse(next)}`);
		if (body[body.length - 1] != ')') body += ')';
		return body += ';';
	} if (['+', '-', '*', '/', '<', '>', '=='].includes(op))
		return compileArithmetic(args, op);
	switch (op) {
		case 'define':
			return compileDefine(args);
		case 'print':
			return compilePrint(args);
		case 'fun':
			return compileFun(args);
		case 'if':
			return compileIf(args);
		case 'while':
			return compileWhile(args);
		case 'array':
			return compileArray(args);
		case 'length':
			return compileLength(args);
		case 'fetch':
			return compileFetch(args);
		default:
			return `${args}`;
	}
}

function compileFetch(args) {
	let arr_name = parse(args[0]);
	let index = parse(args[1]);
	return `${arr_name}[${index}]`;
}

function compilePrint(args) {
	let body = '';
	for (arg of args) {
		body += `${parse(arg)}`;
		if (args.indexOf(arg) == args.length - 1) break;
		body += ',';
	}
	return `console.log(${body}); `;
}

function compileLength(args) { return `${parse(args[0])}.length`; }

function compileArray(args) {
	let body  = '[';
	body += args.reduce((curr, next) => `${curr}, ${next}`);
	return body += ']';
}

function compileWhile(args) {
	let body = '';
	let cond = parse(args.shift());
	for (arg of args) body += parse(arg);
	return `while (${cond}) { ${body} }\n`;
}

function compileArithmetic(args, op) {
	return args.reduce((curr, next) => 
		`${parse(curr)} ${op} ${parse(next)}`);
}

function compileDefine(args) {
	let body = '';
	let name = parse(args[0]);
	if (!declared.includes(name)) {
		body += 'let ';
		declared.push(name);
	}
	let val = parse(args[1]);
	return body += `${name} = ${val}; `;
}

function compileIf(args) {
	let bool_expr = parse(args[0]);
	let if_expr = parse(args[1]);
	let else_expr = parse(args[2]);
	return `(${bool_expr}) ? ${if_expr} : ${else_expr}; `
}

function compileFun(args) {
	let func_body = args.pop();
	let func_args;
	if (args.length == 0) func_args = '';
	else func_args = args.reduce((curr, next) => `${curr}, ${next}`);
	func_body = parse(func_body);
	return `function(${func_args}) { return ${func_body} }`
}

function parseExpr(expr) {
	let parsed_expr = [];
	let arg = '';
	let op = '';
	let eval = false;
	let comma = false;

	for (char of expr) {
		if (char == '(') {
			eval = true;
			break
		}
		op += char;
	}
	if (!eval) return ['', expr];
	for (let i = op.length + 1; i < expr.length - 1; i++) {
		if (expr[i] == ',') {
			if (arg) parsed_expr.push(arg.trim());
			arg = '';
			comma = true;
		} else arg += expr[i];
		if (expr[i] == '(') {
			let paren_count = 1;
			while (paren_count != 0) {
				if (i < expr.length - 1) i++;
				if (expr[i] == ')') paren_count--;
				else if (expr[i] == '(') paren_count++;
				arg += expr[i];
			} if (comma && arg) {
				parsed_expr.push(arg.trim());
				arg = '';
			}
		}
	} if (arg) parsed_expr.push(arg.trim());
	return [op, parsed_expr];
}

function skipComment(prog) {
	for (let i = 0; i < prog.length; i++) {
		if (prog[i] == '#') {
			while (prog[i++] != '\n') {
				if (i > prog.length) break;
				continue;
			}
			prog = prog.slice(i);
		}
	}
	return prog;
}

function parse(prog) {
	let body = '';
	while (prog) {
		let expr = nextExpr(prog);
		prog = prog.slice(expr.length + 1);
		body += compileExpr(expr);
	}
	return body;
}

function run(prog) {
	prog = skipComment(prog);
	let parsed_prog = parse(prog);
	console.log(parsed_prog);
	let main = Function('', parsed_prog);
	main();
}

//run(`# This program prints Hello, world
//	print('Hello, world')`
//)

//run('define(arr, array(1, 2, 3)), print(fetch(arr, 2))');
//run('define(x, 10), print(x + 1)');
//run('define(sum, fun(a, b, +(a, b))), print(sum(1, 2))')
//run('define(f, fun(a, fun(b, +(a, b)))), print(f(4)(5))')
run(`define(local, 0), define(test, fun(define(local, 2))), 
	print('Before:', local), test(local), print('After:', local)`);

//run(`define(x, 10),
//  if (>(x, 5),
//  	print('larger than'),
//  	print('smaller than')
//  )`
//);

//run(`
//  define(total, 0),
//  define(count, 1),
//  while(<(count, 11),
//  	define(total, +(total, count)),
//  	define(count, +(count, 1))),
//  print(total)
//`);

//run(`define(pow, fun(base, exp,
//	if(==(exp, 0), 
//		1,
//		*(base, pow(base, -(exp, 1)))))),
//	print(pow(2, 10))
//`);
