import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "topic-admin",
  brokers: ["localhost:9092"],
});

(async () => {
  const admin = kafka.admin();
  await admin.connect();

  await admin.createTopics({
    topics: [
      {
        topic: "match-event",
        numPartitions: 2,
        replicationFactor: 1,
      },
    ],
    waitForLeaders: true,
  });

  console.log("✅ topic ensured: match-events (2 partitions)");
  await admin.disconnect();
})();
