import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Hi <@${event.user}>! 👋`)
        }
    });
    app.message(/^(ping).*/, async ({ say }) => {
        await say(`pong`);
    });
    app.message(/^(pong).*/, async ({ say }) => {
        await say(`ping`);
    });
    app.message(async ({ message, say }) => {
    if (
        message.subtype === "message_deleted"
    ) {
        await say(`⚠ Warning: Someone deleted a message, There might be a traitor among us... 🤔 ⚠`);
    }
    });
    app.message(async ({ message, say }) => {
    if (
        message.subtype === "message_changed"
    ) {
        await say(`Someone doesn't quite mean what they said... 😑`);
    }
    });
    await app.start(process.env.PORT || 3000);

    app.logger.info("Slack bot is running")
    
})();