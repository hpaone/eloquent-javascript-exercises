const MOUNTAINS = [
	{name: "Kilimanjaro", height: 5895, place: "Tanzania"},
	{name: "Everest", height: 8848, place: "Nepal"},
	{name: "Mount Fuji", height: 3776, place: "Japan"},
	{name: "Vaalserberg", height: 323, place: "Netherlands"},
	{name: "Denali", height: 6168, place: "United States"},
	{name: "Popocatepetl", height: 5465, place: "Mexico"},
	{name: "Mont Blanc", height: 4808, place: "Italy/France"}
];

function makeRow(entries, type) {
	let row = document.createElement('tr');
	entries.forEach(e => {
		let entry = document.createElement(`${type}`);
		entry.appendChild(document.createTextNode(`${e}`));
		if (typeof e == 'number') {
			console.log(e)	
			entry.style.textAlign = 'right';
		}
		row.appendChild(entry);
	})
	return row;
}

let table = document.createElement('table');
table.appendChild(makeRow(Object.keys(MOUNTAINS[0]), 'th'));
for (m of MOUNTAINS) {
	let row = makeRow([m.name, m.height, m.place], 'td');
	table.appendChild(row);
}
console.log(table);
let mountains = document.getElementById('mountains');
mountains.parentNode.replaceChild(table, mountains)
