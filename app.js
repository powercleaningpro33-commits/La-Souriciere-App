const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");
const messages = document.querySelector("#messages");
const suggestions = document.querySelectorAll(".suggestion");

const replies = [
  {
    match: /menu|mange|repas|plat|manger|conseil|sugg[ée]r/i,
    answer: "Pour un repas tout doux, regardez nos plats du jour et nos options végétariennes dans le menu. Vous avez plutôt envie de quelque chose de léger ou de bien réconfortant ?"
  },
  {
    match: /commande|suivi|o[uù] est|statut/i,
    answer: "Je peux vous aider à suivre votre commande ! Dans l’application, ouvrez « Mes commandes » pour voir son statut en temps réel. 🛵"
  },
  {
    match: /d[ée]lai|livraison|combien de temps|quand/i,
    answer: "Les délais de livraison dépendent de votre adresse et du restaurant. Vous les verrez juste avant de confirmer votre commande. 📍"
  },
  {
    match: /bonjour|salut|coucou|hello/i,
    answer: "Bonjour ! Ravie de vous retrouver 😊 Dites-moi, qu’est-ce qui vous ferait plaisir ?"
  }
];

function addMessage(text, sender) {
  const article = document.createElement("article");
  article.className = `message ${sender === "user" ? "user-message" : "assistant-message"}`;

  if (sender === "assistant") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "s.";
    article.append(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  const time = document.createElement("time");
  time.dateTime = new Date().toISOString();
  time.textContent = new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
  bubble.append(paragraph, time);
  article.append(bubble);
  messages.append(article);
  messages.scrollTop = messages.scrollHeight;
}

function getReply(text) {
  const topic = replies.find((item) => item.match.test(text));
  return topic?.answer ?? "Je suis encore en mode démo, alors je ne sais pas répondre à tout. Essayez de me demander le menu, le suivi d’une commande ou les délais de livraison !";
}

function sendMessage(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  addMessage(trimmed, "user");
  input.value = "";
  input.focus();

  const typing = document.createElement("article");
  typing.className = "message assistant-message typing";
  typing.setAttribute("aria-label", "Souris prépare une réponse");
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = "Souris réfléchit…";
  typing.append(bubble);
  messages.append(typing);
  messages.scrollTop = messages.scrollHeight;

  window.setTimeout(() => {
    typing.remove();
    addMessage(getReply(trimmed), "assistant");
  }, 450);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

suggestions.forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.textContent));
});
