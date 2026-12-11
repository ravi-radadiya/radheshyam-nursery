import { site } from "./site";

export const messages = {
  general: "Hi, I found you on your website and have a question about plants.",
  bulk: "Hi, I would like a quote for a bulk order. My plant list: ",
  plant: (name: string) => `Hi, do you have ${name} available?`,
};

/** A wa.me link that opens a chat with the nursery, with the message typed in. */
export function waLink(text: string = messages.general) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telLink = `tel:${site.phone}`;
