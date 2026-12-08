import { describe, expect, it } from "vitest";
import {
  buildRawEmail, classifyReply, encodeHeader, isThreadReply, mailbox, mayHaveSent, pickFrom, signerFits, signerOf, visibleText, type SendAs,
} from "@/lib/outreach/gmail-mime";

// Decodes what buildRawEmail returns back into headers and body, as a mail app would.
function decode(raw: string) {
  const text = Buffer.from(raw, "base64url").toString("utf8");
  const [head, ...rest] = text.split("\r\n\r\n");
  const headers = Object.fromEntries(head.split("\r\n").map((l) => [l.slice(0, l.indexOf(":")).toLowerCase(), l.slice(l.indexOf(":") + 1).trim()]));
  const body = Buffer.from(rest.join("\r\n\r\n").replace(/\r\n/g, ""), "base64").toString("utf8");
  return { headers, body, text };
}
const fromWord = (w: string) => Buffer.from(w.replace(/^=\?UTF-8\?B\?|\?=$/g, ""), "base64").toString("utf8");

describe("buildRawEmail", () => {
  it("builds a plain-text UTF-8 email Gmail can send", () => {
    const { headers, body, text } = decode(buildRawEmail({
      from: "team@prionation.io", fromName: "Darwin Prayoga", to: "owner@cafe.example", subject: "A question about your orders", body: "Hi team,\n\nShort note.\n\nDarwin",
    }));
    expect(headers.from).toBe('"Darwin Prayoga" <team@prionation.io>');
    expect(headers.to).toBe("owner@cafe.example");
    expect(headers.subject).toBe("A question about your orders");
    expect(headers["content-type"]).toBe('text/plain; charset="UTF-8"');
    expect(headers["content-transfer-encoding"]).toBe("base64");
    expect(headers["in-reply-to"]).toBeUndefined();
    expect(body).toBe("Hi team,\r\n\r\nShort note.\r\n\r\nDarwin");
    // Every line of the encoded body stays under the 78-character limit.
    expect(text.split("\r\n").every((l) => l.length <= 78)).toBe(true);
  });

  it("encodes French subjects and names, and keeps accents in the body", () => {
    const { headers, body } = decode(buildRawEmail({ from: "team@epidom.fr", fromName: "Évan Cao", to: "a@b.fr", subject: "Votre café à Lyon", body: "Bonjour,\nÀ bientôt." }));
    expect(headers.subject.startsWith("=?UTF-8?B?")).toBe(true);
    expect(fromWord(headers.subject)).toBe("Votre café à Lyon");
    expect(fromWord(headers.from.split(" <")[0])).toBe("Évan Cao");
    expect(body).toContain("À bientôt.");
  });

  it("threads a follow-up under the first email", () => {
    const { headers } = decode(buildRawEmail({ from: "a@b.io", to: "c@d.io", subject: "Re: hello", body: "x", inReplyTo: "<abc@mail.gmail.com>" }));
    expect(headers["in-reply-to"]).toBe("<abc@mail.gmail.com>");
    expect(headers.references).toBe("<abc@mail.gmail.com>");
  });

  it("cannot be made to add headers through a subject or a name", () => {
    const { headers } = decode(buildRawEmail({ from: "a@b.io", fromName: 'Eve"\r\nBcc: x@y.io', to: "c@d.io", subject: "Hi\r\nBcc: x@y.io", body: "x" }));
    expect(headers.bcc).toBeUndefined();
    expect(headers.subject).toBe("Hi Bcc: x@y.io");
  });
});

describe("headers", () => {
  it("leaves ASCII alone and encodes the rest", () => {
    expect(encodeHeader("Hello")).toBe("Hello");
    expect(fromWord(encodeHeader("Déjà vu"))).toBe("Déjà vu");
  });
  it("writes a bare address when there is no name", () => {
    expect(mailbox("a@b.io")).toBe("a@b.io");
    expect(mailbox("a@b.io", "Team")).toBe('"Team" <a@b.io>');
  });
  it("spots a follow-up subject", () => {
    expect(isThreadReply("Re: your café")).toBe(true);
    expect(isThreadReply("RE : x")).toBe(true);
    expect(isThreadReply("Reorders at your café")).toBe(false);
  });
});

describe("who signed it", () => {
  const prionation = "Hi team,\n\nA short note.\n\nDarwin Prayoga\nPRIONATION.io, team managed remotely from Bali";
  const epidomFr = "Bonjour,\n\nUn mot.\n\nEvan Cao\nFondateur, Epidom\nWhatsApp : +33 7 00 00 00 00";

  it("reads the name at the top of the signature block", () => {
    expect(signerOf(prionation)).toBe("Darwin Prayoga");
    expect(signerOf(epidomFr)).toBe("Evan Cao");
    expect(signerOf("Hi,\n\nJust this.\n\nThanks")).toBe("");
  });

  it("lets a mailbox send only what its owner signed", () => {
    expect(signerFits("Darwin Prayoga", { address: "darwin@example.com", name: "" })).toBe(true);
    expect(signerFits("Darwin Prayoga", { address: "someone@gmail.com", name: "Darwin Prayoga" })).toBe(true);
    expect(signerFits("Evan Cao", { address: "darwin@example.com", name: "Darwin Prayoga" })).toBe(false);
    expect(signerFits("Évan", { address: "evan@example.fr" })).toBe(true);
    expect(signerFits("", { address: "x@y.io" })).toBe(true);
  });
});

describe("pickFrom", () => {
  const sendAs: SendAs[] = [
    { email: "someone@gmail.com", name: "", isDefault: true },
    { email: "team@prionation.io", name: "Darwin Prayoga", isDefault: false },
    { email: "team@epidom.fr", name: "Darwin", isDefault: false },
  ];
  it("uses the address on the client's own domain", () => {
    expect(pickFrom(sendAs, "PRIONATION")?.email).toBe("team@prionation.io");
    expect(pickFrom(sendAs, "Epidom")?.email).toBe("team@epidom.fr");
  });
  it("keeps the person's choice while Gmail still lists it", () => {
    expect(pickFrom(sendAs, "Epidom", "someone@gmail.com")?.email).toBe("someone@gmail.com");
    expect(pickFrom(sendAs, "Epidom", "gone@epidom.fr")?.email).toBe("team@epidom.fr");
  });
  it("falls back to Gmail's default address", () => {
    expect(pickFrom(sendAs.slice(0, 1), "Epidom")?.email).toBe("someone@gmail.com");
    expect(pickFrom([], "Epidom")).toBeUndefined();
  });
});

describe("answers", () => {
  it("keeps only the new part of a reply", () => {
    expect(visibleText("Yes, tell me more.\n\nOn Mon, 8 Dec 2026, Darwin wrote:\n> Hi team")).toBe("Yes, tell me more.");
    expect(visibleText("Oui, pourquoi pas.\nLe lun. 8 déc. 2026, Evan a écrit :\n> Bonjour")).toBe("Oui, pourquoi pas.");
    expect(visibleText("Sure\n> quoted")).toBe("Sure");
  });

  it("sorts bounces, opt-outs and real answers", () => {
    expect(classifyReply("Mail Delivery Subsystem <mailer-daemon@googlemail.com>", "Address not found")).toBe("bounce");
    expect(classifyReply("owner@cafe.example", "No thanks\n\nOn Mon, Darwin wrote:\n> Hi")).toBe("optout");
    expect(classifyReply("owner@cafe.example", "Non merci")).toBe("optout");
    expect(classifyReply("owner@cafe.example", "Unsubscribe me please")).toBe("optout");
    expect(classifyReply("owner@cafe.example", "No, but my partner might be interested. Can you call Thursday?")).toBe("reply");
    expect(classifyReply("owner@cafe.example", "Yes please, send the details")).toBe("reply");
  });

  it("paces one mailbox to one email per gap", () => {
    expect(mayHaveSent(0, 1_000, 60_000)).toBe(true);
    expect(mayHaveSent(1_000, 30_000, 60_000)).toBe(false);
    expect(mayHaveSent(1_000, 61_000, 60_000)).toBe(true);
  });
});
