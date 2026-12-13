const results = [
	{ name: "Satisfied", count: 1043, color: "lightblue "},
	{ name: "Neutral", count: 563, color: "lightgreen "},
	{ name: "Unsatisfied", count: 510, color: "pink" },
	{ name: "No comment", count: 175, color: "silver" }
];

let cx = document.querySelector('canvas').getContext('2d');
let total = results.reduce((sum, {count}) => sum + count, 0);
let currentAngle = -0.5 * Math.PI;
let textAngle;
cx.translate(100, 100);
cx.font = '16px Georgia';
for (let result of results) {
	let sliceAngle = (result.count / total) * 2 * Math.PI;
	cx.beginPath();
	cx.arc(0, 0, 100, currentAngle, currentAngle + sliceAngle);
	cx.lineTo(0, 0);
	cx.fillStyle = result.color;
	cx.fill();

	cx.fillStyle = 'black';
	if (result.count > 1000)
		cx.fillText(result.name, 25, 0);
	else if(result.count > 100) {
		if (result.count > 500) textAngle = currentAngle + Math.PI / 4;
		else textAngle = currentAngle + Math.PI / 8;
		cx.rotate(textAngle);
		cx.fillText(result.name, 25, 0);
		cx.rotate(-textAngle);
	}
	currentAngle += sliceAngle;
}
