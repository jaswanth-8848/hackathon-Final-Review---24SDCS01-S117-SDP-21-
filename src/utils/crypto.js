
// Simple one-way hash for demo only. Do NOT use in production.
export function hashPassword(pwd){
  // simple base64 of sha256
  const enc = new TextEncoder().encode(pwd)
  return crypto.subtle.digest('SHA-256', enc).then(buf => {
    const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)))
    return b64
  })
}
