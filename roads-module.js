const { buildGraph } = require('./graph');
const roads = [
  "Alice's House-Bob's House",   "Alice's House-Cabin",
  "Alice's House-Post Office",   "Bob's House-Town Hall",
  "Daria's House-Ernie's House", "Daria's House-Town Hall",
  "Ernie's House-Grete's House", "Grete's House-Farm",
  "Grete's House-Shop",          "Marketplace-Farm",
  "Marketplace-Post Office",     "Marketplace-Shop",
  "Marketplace-Town Hall",       "Shop-Town Hall"
];

function treat_arr(arr) {
	let arr_treated = [];
	let arr_elem;
	let regex_treat = /(.+)-(.+)/;
	for (elem of arr) {
		elem.replace(
			regex_treat, (_, match1, match2) => {
				arr_elem = [[ match1, match2 ]]	
			});
		arr_treated.push(arr_elem.pop());
	}
	return arr_treated;
}

/* A much simpler solution would be to use the '.split' and '.map' methods
 * instead of writing the above 'treat_arr' function. The final result would be:
 *
/* exports.buildGraph(roads.map(r => r.split('-')));

exports.buildGraph(treat_arr(roads)));
