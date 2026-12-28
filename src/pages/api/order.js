// Sends site forms to Telegram. The bot token stays on the server.
const TITLES = {
    order: "💬 Новый заказ:",
    lead: "💬 Новая заявка:",
};

const clean = (value, max) => String(value ?? "").trim().slice(0, max);

export default async function handler(req, res) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ ok: false });
    }

    const body = req.body || {};
    const name = clean(body.name, 100);
    const phone = clean(body.phone, 20);

    if (!name || !/^\+998\d{9}$/.test(phone)) {
        return res.status(400).json({ ok: false });
    }

    const kind = body.kind === "order" ? "order" : "lead";
    const product = kind === "order"
        ? `\nТовар: ${clean(body.product, 200) || "Неизвестный товар"}`
        : "";

    const text = `${TITLES[kind]}${product}

Данные клиента:
Имя: ${name}
Телефон: ${phone}
Тип бизнеса: ${clean(body.type, 100)}
Промокод: ${clean(body.promo, 32) || "—"}
Комментарии: ${clean(body.comment, 1000)}`;

    // NEXT_PUBLIC_* is the old name, kept so that orders work until .env.local is updated.
    const token = process.env.BOT_TOKEN || process.env.NEXT_PUBLIC_BOT_TOKEN;
    const chatId = process.env.BOT_CHAT_ID || process.env.NEXT_PUBLIC_BOT_CHAT_ID;

    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: chatId, text }),
        });

        if (!response.ok) {
            console.error("Telegram sendMessage failed:", response.status);
            return res.status(502).json({ ok: false });
        }
        return res.status(200).json({ ok: true });
    } catch (error) {
        console.error("Telegram sendMessage error:", error.message);
        return res.status(502).json({ ok: false });
    }
}
