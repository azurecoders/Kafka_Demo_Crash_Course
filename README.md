# 🏏 Kafka IPL Event Streaming Demo

**Apache Kafka (KRaft mode) + Node.js (KafkaJS) + Bun**

An end-to-end **event-driven system** that streams **two IPL cricket matches in parallel** using **Apache Kafka** with **multiple consumer groups** (Scoreboard, Commentary, Analytics).

This project is built for **learning and understanding Kafka fundamentals** such as:

- Producers & Consumers
- Topics & Partitions
- Consumer Groups
- Ordering guarantees
- Fan-out architecture
- Replayability (offsets)

---

## 📌 Key Highlights

- ✅ Official **Apache Kafka Docker image** (`apache/kafka:4.1.0`)
- ✅ **KRaft mode** (no ZooKeeper)
- ✅ Single broker acting as **Controller + Broker**
- ✅ **Key-based partitioning** (one partition per match)
- ✅ **Multiple independent consumer groups**
- ✅ Built with **KafkaJS**
- ✅ Uses **Bun** as the runtime & package manager

---

## 🧠 Architecture Overview

```
                         ┌─────────────────────┐
                         │   producer.js       │
                         │ (IPL Match Events)  │
                         └─────────┬───────────┘
                                   │
                                   ▼
                    ┌─────────────────────────────┐
                    │        Kafka Broker          │
                    │   Topic: match-events        │
                    │   Partitions: 2              │
                    │   (KRaft Mode)               │
                    └─────────┬─────────┬─────────┘
                              │         │
        ┌─────────────────────┘         └─────────────────────┐
        ▼                                                       ▼
┌─────────────────────┐                               ┌─────────────────────┐
│ scoreboard-group    │                               │ analytics-group     │
│ scoreboard.js       │                               │ analytics.js        │
│ Live match score    │                               │ Player statistics   │
└─────────────────────┘                               └─────────────────────┘
                              │
                              ▼
                     ┌─────────────────────┐
                     │ commentary-group    │
                     │ commentary.js       │
                     │ Ball-by-ball feed   │
                     └─────────────────────┘
```

---

## 📂 Folder Structure

```
Kafka-demo/
│
├── server.properties        # Kafka broker configuration (KRaft)
├── admin.js                 # Kafka Admin (topic creation)
├── producer.js              # Match event producer
├── scoreboard.js            # Consumer: live scoreboard
├── commentary.js            # Consumer: commentary feed
├── analytics.js             # Consumer: player analytics
│
├── package.json
├── bun.lockb
└── README.md
```

---

## 🧰 Prerequisites

- Docker (Docker Desktop or Docker Engine)
- Bun `v1.0+`
- Node.js 18+
- Linux / macOS / Windows (WSL recommended on Windows)

---

## ⚡ Kafka Setup (Quick Start)

### 1️⃣ Create project directory

```bash
mkdir Kafka-demo && cd Kafka-demo
```

### 2️⃣ Create Docker network & volume

```bash
docker network create kafka-net
docker volume create kafka-data
```

### 3️⃣ Create `server.properties`

```properties
process.roles=broker,controller
node.id=1

controller.listener.names=CONTROLLER
listeners=PLAINTEXT://:9092,CONTROLLER://:9093
advertised.listeners=PLAINTEXT://localhost:9092
controller.quorum.voters=1@localhost:9093

log.dirs=/var/lib/kafka/data

num.partitions=2
offsets.topic.replication.factor=1
transaction.state.log.replication.factor=1
transaction.state.log.min.isr=1
group.initial.rebalance.delay.ms=0
```

### 4️⃣ Generate Cluster ID

```bash
docker run --rm apache/kafka:4.1.0 /opt/kafka/bin/kafka-storage.sh random-uuid
```

### 5️⃣ Format Kafka storage

```bash
docker run --rm -v kafka-data:/var/lib/kafka/data -v ${PWD}/server.properties:/tmp/server.properties apache/kafka:4.1.0 /opt/kafka/bin/kafka-storage.sh format -t <CLUSTER_ID> -c /tmp/server.properties
```

### 6️⃣ Start Kafka broker

```bash
docker run -d --name kafka --network kafka-net -p 9092:9092 -v kafka-data:/var/lib/kafka/data -v ${PWD}/server.properties:/opt/kafka/config/server.properties apache/kafka:4.1.0 /opt/kafka/bin/kafka-server-start.sh /opt/kafka/config/server.properties
```

---

## 🧪 Bun + KafkaJS Setup

```bash
bun init -y
bun add kafkajs
```

Ensure `package.json` contains:

```json
{ "type": "module" }
```

---

## ▶️ Running the Demo

```bash
bun run admin.js
bun run scoreboard.js
bun run commentary.js
bun run analytics.js
bun run producer.js
```

---

## 🧠 Kafka Concepts Demonstrated

| Concept         | Implementation                      |
| --------------- | ----------------------------------- |
| Producer        | producer.js                         |
| Topic           | match-events                        |
| Partitions      | 2 (per match)                       |
| Ordering        | Key-based                           |
| Consumer Groups | scoreboard / commentary / analytics |
| Fan-out         | Multiple groups                     |
| Replayability   | fromBeginning                       |

---

## 🙏 Credits & Acknowledgements

This project was built as a **learning exercise** while following Kafka tutorials by:

**Tech By Anil Official**
GitHub: [https://github.com/techbyaniofficial](https://github.com/techbyaniofficial)

All credit for the original learning material goes to the creator.

---

## ⚠️ Disclaimer

This repository is intended for **educational purposes only** and is **not production-ready**.

---

## 🚀 Final Note

This project provides a solid foundation for understanding **Kafka and event-driven architecture**. Feel free to fork, explore, and improve it 🚀
