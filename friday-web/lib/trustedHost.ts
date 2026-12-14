const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/** This machine, your home network (private IPs, *.local) or your Tailscale network. */
export function isTrustedHost(host: string): boolean {
  if (LOCAL_HOSTS.has(host) || host.endsWith(".local") || host.endsWith(".ts.net")) return true;
  const ip = host.match(/^(\d+)\.(\d+)\.\d+\.\d+$/);
  if (!ip) return false;
  const [a, b] = [Number(ip[1]), Number(ip[2])];
  return (
    a === 10 ||
    (a === 192 && b === 168) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 100 && b >= 64 && b <= 127) // Tailscale
  );
}
