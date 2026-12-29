// Minimal SMTP client for Gmail over TLS. `connect` comes from "cloudflare:sockets".
const base64 = (text) => btoa(Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b)).join(""));

export async function sendGmail(connect, { user, password, to, subject, html }) {
  const socket = connect({ hostname: "smtp.gmail.com", port: 465 }, { secureTransport: "on" });
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  async function expect(code) {
    let reply = "";
    // The last line of a reply has a space after its status code
    while (!/(^|\n)\d{3} [^\n]*\n$/.test(reply)) {
      const { value, done } = await reader.read();
      if (done) throw new Error("Gmail closed the connection");
      reply += decoder.decode(value, { stream: true });
    }
    const last = reply.trim().split("\n").pop();
    if (!last.startsWith(String(code))) throw new Error(`Gmail replied: ${last}`);
  }

  async function command(line, code) {
    await writer.write(encoder.encode(`${line}\r\n`));
    await expect(code);
  }

  try {
    await expect(220);
    await command("EHLO genz-solutions.pages.dev", 250);
    await command(`AUTH PLAIN ${base64(`\0${user}\0${password.replace(/\s/g, "")}`)}`, 235);
    await command(`MAIL FROM:<${user}>`, 250);
    await command(`RCPT TO:<${to}>`, 250);
    await command("DATA", 354);
    const message = [
      `From: GenZ Solutions <${user}>`,
      `To: <${to}>`,
      `Subject: =?UTF-8?B?${base64(subject)}?=`,
      `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
      "MIME-Version: 1.0",
      "Content-Type: text/html; charset=UTF-8",
      "Content-Transfer-Encoding: base64",
      "",
      base64(html).replace(/.{76}/g, "$&\r\n"),
      ".",
    ].join("\r\n");
    await command(message, 250);
    await command("QUIT", 221);
  } finally {
    await socket.close().catch(() => {});
  }
}
