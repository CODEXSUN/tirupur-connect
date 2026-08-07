import { createConnection } from "node:net";

export async function checkRedis(redisUrl: string) {
  const url = new URL(redisUrl);
  if (url.protocol !== "redis:") throw new Error("TRADES_REDIS_URL must use redis://.");
  const response = await sendRedisPing(url);
  if (!response.includes("+PONG")) throw new Error("Redis did not answer PING.");
  return { host: url.hostname, port: Number(url.port || 6379) };
}

function sendRedisPing(url: URL) {
  return new Promise<string>((resolve, reject) => {
    const socket = createConnection({ host: url.hostname, port: Number(url.port || 6379) });
    let response = "";
    const timer = setTimeout(() => socket.destroy(new Error("Redis health check timed out.")), 3000);
    socket.setEncoding("utf8");
    socket.on("error", reject);
    socket.on("data", (chunk) => {
      response += chunk;
      const expected = url.password ? 2 : 1;
      if ((response.match(/\r\n/gu)?.length ?? 0) >= expected) socket.end();
    });
    socket.on("close", () => {
      clearTimeout(timer);
      resolve(response);
    });
    socket.on("connect", () => {
      if (url.password) {
        const password = decodeURIComponent(url.password);
        socket.write(
          `*2\r\n$4\r\nAUTH\r\n$${Buffer.byteLength(password)}\r\n${password}\r\n`
        );
      }
      socket.write("*1\r\n$4\r\nPING\r\n");
    });
  });
}
