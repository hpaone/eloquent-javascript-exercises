async function fetchMedia(type) {
	const url =  'https://eloquentjavascript.net/author';
	let resp = await fetch(url, { headers: { accept: type } });
	console.log(await resp.text());
}

['text/plain', 
'text/html', 
'application/json',
'application/rainbows+unicorns'].forEach(type => fetchMedia(type));
