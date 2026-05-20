export default { async fetch(request) {
	const url = new URL(request.url);
	url.hostname = "example.com"

	return fetch(url.toString(), request);
} };
