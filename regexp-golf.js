console.log('1. car and cat');
let regex1 = /ca[rt]/;
console.log(regex1.test('concat'));
console.log(regex1.test('concar'));
console.log(regex1.test('conman'));

console.log('2. pop and prop');
let regex2 = /pr?op/;
console.log(regex2.test('popboy'));
console.log(regex2.test('propkid'));
console.log(regex2.test('paprika'));

console.log('3. ferret, ferry and ferrari');
let regex3 = /ferr[(et)y(ari)]/
console.log(regex3.test('billy the ferret'));
console.log(regex3.test('ferrywheel'));
console.log(regex3.test('My yellow ferrari'));
console.log(regex3.test('I hate cars'));

console.log('4. Words ending in ious');
let regex4 = /ious\b/;
console.log(regex4.test('ious'));
console.log(regex4.test('pinious'));
console.log(regex4.test('iousTest'));
console.log(regex4.test('Should not work'));

console.log('5. Whitespace followed by period, comma, colon or semicolon');
let regex5 = /\s[.,:;]/
console.log(regex5.test(' .'));
console.log(regex5.test(' ,'));
console.log(regex5.test(' :'));
console.log(regex5.test(' ;'));
console.log(regex5.test('Should be false'));
console.log(regex5.test(';,.:'));
console.log(regex5.test('Should be ,true'));
console.log(regex5.test('Sh ;ould be true'));

console.log('6. A word longer than six letters');
let regex6 = /[\w]{7}/;
console.log(regex6.test('123456'));
console.log(regex6.test('aaaaaaaaaaa'));
console.log(regex6.test('a'));
console.log(regex6.test('abc abc'));
console.log(regex6.test('abc abcabcd'));

console.log('7. Word without the letter e or E');
let regex7 = /\b[^\We]+\b/i;
console.log(regex7.test('Valid string'));
console.log(regex7.test('The letter a'));
