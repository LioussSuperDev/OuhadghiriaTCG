import Fastify from "fastify";
import mongoose from "mongoose";

const app = Fastify({ logger: true });

app.get("/health", async () => {
  return { ok: true };
});

async function start() {
  const port = Number(process.env.PORT) || 3001;
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing");
  }

  await mongoose.connect(mongoUri);
  app.log.info("Mongo connected");

  await app.listen({ port, host: "0.0.0.0" });
  app.log.info(`API listening on :${port}`);
}

start().catch((err) => {
  app.log.error(err);
  process.exit(1);
});
