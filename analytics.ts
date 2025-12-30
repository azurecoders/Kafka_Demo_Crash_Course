import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "analytics-service",
  brokers: ["localhost:9092"],
});

const topic = "match-event";
const groupId = "analytics-group";

(async () => {
  const consumer = await kafka.consumer({ groupId });
  await consumer.connect();
  await consumer.subscribe({ topic, fromBeginning: true });

  const stats = {};

  await consumer.run({
    eachMessage: async ({ partition, message }) => {
      const { matchId, matchName, runs, isWicket, batsman } = JSON.parse(
        message.value?.toString()
      );

      if (!stats[matchId]) stats[matchId] = {};
      stats[matchId][batsman] =
        (stats[matchId][batsman] || 0) + (isWicket ? 0 : runs);

      console.log(
        `📈 [ANALYTICS][P${partition}] ${matchName} → ${JSON.stringify(
          stats[matchId]
        )}`
      );
    },
  });
})();
