import { createServer } from 'node:http';

export function buildGreeting(name = 'friend') {
  const cleanName = String(name).trim().slice(0, 40) || 'friend';

  return {
    service: 'devsecops-starter-lab',
    message: `hello, ${cleanName}`
  };
}

export function requestHandler(request, response) {
  const url = new URL(request.url, 'http://localhost');
  const body = buildGreeting(url.searchParams.get('name') ?? 'friend');

  response.writeHead(200, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT ?? 3000);
  const server = createServer(requestHandler);

  server.listen(port, () => {
    console.log(`devsecops starter lab listening on http://localhost:${port}`);
  });
}
