/*
 * Some notes regarding this exercise:
 * 	- The improvements are written to accomodate the already present book code,
 * 	such as: buildGraph, VillageState, move, etc. Since they provide the basic
 * 	functionality.
 * 	- The opportunity bot checks the all possible routes by passing his
 * 	delievery list to the previously supplied findRoute (that returns the
 * 	shortest route given a destination and starting point). It then scores the
 * 	routes based on how efficient they can be, based on how many locations
 * 	pertinent to the delievery list they pass by. It also gives preference to
 * 	to picking up packages in a route assuming the bot is not holding any
 * 	packages. Finally, it also tries to take in consideration more connected
 * 	nodes (3 or higher);
 * 	- Regarding performance, it is slightly better than goalOriented bot
 * 	assuming smaler states, but it is substantially gets subsutantially better
 * 	as the state gets larger.
*/
var roads = [
  "Alice's House-Bob's House",   "Alice's House-Cabin",
  "Alice's House-Post Office",   "Bob's House-Town Hall",
  "Daria's House-Ernie's House", "Daria's House-Town Hall",
  "Ernie's House-Grete's House", "Grete's House-Farm",
  "Grete's House-Shop",          "Marketplace-Farm",
  "Marketplace-Post Office",     "Marketplace-Shop",
  "Marketplace-Town Hall",       "Shop-Town Hall"
];

function buildGraph(edges) {
  let graph = Object.create(null);
  function addEdge(from, to) {
    if (graph[from] == null) {
      graph[from] = [to];
    } else {
      graph[from].push(to);
    }
  }
  for (let [from, to] of edges.map(r => r.split("-"))) {
    addEdge(from, to);
    addEdge(to, from);
  }
  return graph;
}

var roadGraph = buildGraph(roads);

var VillageState = class VillageState {
  constructor(place, parcels) {
    this.place = place;
    this.parcels = parcels;
  }

  move(destination) {
    if (!roadGraph[this.place].includes(destination)) {
      return this;
    } else {
      let parcels = this.parcels.map(p => {
        if (p.place != this.place) return p;
        return {place: destination, address: p.address};
      }).filter(p => p.place != p.address);
      return new VillageState(destination, parcels);
    }
  }
}

function runRobot(state, robot, memory) {
  for (let turn = 0;; turn++) {
    if (state.parcels.length == 0) { return turn; }
    let action = robot(state, memory);
    state = state.move(action.direction);
    memory = action.memory;
    console.log(`Moved to ${action.direction}`);
  }
}

function randomPick(array) {
  let choice = Math.floor(Math.random() * array.length);
  return array[choice];
}

function randomRobot(state) {
  return {direction: randomPick(roadGraph[state.place])};
}

VillageState.random = function(parcelCount = 5) {
  let parcels = [];
  for (let i = 0; i < parcelCount; i++) {
    let address = randomPick(Object.keys(roadGraph));
    let place;
    do {
      place = randomPick(Object.keys(roadGraph));
    } while (place == address);
    parcels.push({place, address});
  }
  return new VillageState("Post Office", parcels);
};

var mailRoute = [
  "Alice's House", "Cabin", "Alice's House", "Bob's House",
  "Town Hall", "Daria's House", "Ernie's House",
  "Grete's House", "Shop", "Grete's House", "Farm",
  "Marketplace", "Post Office"
];

function routeRobot(state, memory) {
  if (memory.length == 0) {
    memory = mailRoute;
  }
  return {direction: memory[0], memory: memory.slice(1)};
}

function findRoute(graph, from, to) {
  let work = [{at: from, route: []}];
  for (let i = 0; i < work.length; i++) {
	let {at, route} = work[i];
    for (let place of graph[at]) {
      if (place == to) return route.concat(place);
      if (!work.some(w => w.at == place)) {
        work.push({at: place, route: route.concat(place)});
      }
    }
  }
}

function goalOrientedRobot({place, parcels}, route) {
  if (route.length == 0) {
    let parcel = parcels[0];
    if (parcel.place != place) {
      route = findRoute(roadGraph, place, parcel.place);
    } else {
      route = findRoute(roadGraph, place, parcel.address);
    }
  }
  return {direction: route[0], memory: route.slice(1)};
}

function linkCompute(graph) {
	let	graph_link = [], graph_keys = Object.keys(roadGraph);
	for (let key of graph_keys) 
		graph_link.push({ place: key, links: graph[key].length });
	return graph_link;
}

let linkGraph = linkCompute(roadGraph);

function scoreRoute(parcels, route, holding, linkGraph) {
	let score = 0;
	let bias_place = 0;
	let bias_address = 0;
	if (!holding) {
		bias_place = 1;
		bias_address = -1;
	}

	for (parcel of parcels) {
		if (route.some(r => r == parcel.place)) score += 1 + bias_place;
		if (route.some(r => r != parcel.place)) score -= 1 + bias_place;

		if (route.some(r => r == parcel.address)) score += 1 + bias_address;
		if (route.some(r => r != parcel.address)) score -= 1 + bias_address;
	} 
	for (r of route) {
		linkGraph.some(e => {
			if (e.place == r && e.links >= 3)
				score ++;
		})
	}
	return score;
}


function possibleRoutes({ place, parcels }) {
	let routes = [];
	for (parcel of parcels) {
		if (place != parcel.place)
			routes.push(findRoute(roadGraph, place, parcel.place))
		if (place != parcel.address)
			routes.push(findRoute(roadGraph, place, parcel.address))
	}
	return routes;
}

function routePick(routes, scores) {
	let bestIndex = scores.indexOf(Math.max(...scores));
	return routes[bestIndex];
}

let holding = false;
function opportunityBot({ place, parcels }, route) {
	if (route.length == 0) {
		let scores = [];
		let routes = possibleRoutes({ place, parcels });
		for (r of routes) scores.push(scoreRoute(parcels, r, holding, linkGraph));
		route = routePick(routes, scores);
	} 
  return {direction: route[0], memory: route.slice(1)};
}

function compareRobots(botA, memA, botB, memB) {
	let stepsA = 0, stepsB = 0;
	for (let i = 0; i < 100; i++) {
		let tasks = VillageState.random(100);
		stepsA += runRobot(tasks, botA, memA);
		stepsB += runRobot(tasks, botB, memB);
	}
	console.log('Average Number of steps for A:', stepsA / 100);
	console.log('Average Number of steps for B:', stepsB / 100);
}

let state = VillageState.random(3);
//console.log(state);
//console.log(runRobot(state, goalOrientedRobot, []));
//console.log(runRobot(state, opportunityBot, []));
compareRobots(goalOrientedRobot, [], opportunityBot, []);
