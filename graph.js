/* Build graph expects an array with sub-arrays of two elements: the start and
 * end points of the road. It then builds another array of arrays, where the
 * first element of each sub-array is a node in the graph and the second element
 * is an array of connected nodes where is possible to move to.
*/

exports.buildGraph = function(arr) {
	let graph = [];
	for (connection of arr) {
		start = connection[0];
		end = connection[1];
		if (!graph.some(node => start == node.start)) {
			let new_node = { start: start, dests: [] };
			new_node.dests.push(end);
			graph.push(new_node);
		} else {
			graph.forEach(node => {
				if (start == node.start && !(end in node.dests))
					node.dests.push(end);
			});
		}
	}
	return graph;
}
