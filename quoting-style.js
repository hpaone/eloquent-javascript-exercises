let text = "'I'm the cook,' he said, 'it's my job.'";
// My ansewer
console.log(text.replace(/^'|(\W)'|'$/g, '$1"'));
// Book ansewer
console.log(text.replace(/(^|\W)'|'(\W|$)/g, '$1"$2'));
