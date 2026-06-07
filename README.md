# Real-Time Database Update System

## Overview

This project implements a real-time database update system where connected clients automatically receive updates whenever data changes in the PostgreSQL database.

The solution eliminates the need for client-side polling by using PostgreSQL's LISTEN/NOTIFY mechanism along with Socket.IO for real-time communication.

---

## Problem Statement

Design and implement a system where:

* Any INSERT operation on the `orders` table triggers an update.
* Any UPDATE operation on the `orders` table triggers an update.
* Any DELETE operation on the `orders` table triggers an update.
* Connected clients receive updates automatically in real time.
* The system does not rely on polling.

---

## Tech Stack

### Backend

* Node.js
* Express.js
* Socket.IO

### Database

* PostgreSQL
* PostgreSQL Trigger Functions
* PostgreSQL LISTEN / NOTIFY

### Frontend

* HTML
* CSS
* JavaScript

---

## Database Schema

```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100),
    product_name VARCHAR(100),
    status VARCHAR(20),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## System Architecture

```text
+------------------+
|   PostgreSQL     |
|   Orders Table   |
+---------+--------+
          |
          | Trigger
          ▼
+------------------+
|   pg_notify()    |
+---------+--------+
          |
          | LISTEN
          ▼
+------------------+
| Node.js Backend  |
+---------+--------+
          |
          | Socket.IO
          ▼
+------------------+
| Connected Client |
+------------------+
```

---

## Event Flow

```text
Database Change
      │
      ▼
PostgreSQL Trigger
      │
      ▼
pg_notify()
      │
      ▼
listener.js
      │
      ▼
Socket.IO
      │
      ▼
Connected Clients
```

---

## Project Structure

```text
real-time-db-updates/
│
├── client/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── server/
│   ├── db.js
│   ├── listener.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Folder Description

| File/Folder        | Description                         |
| ------------------ | ----------------------------------- |
| client/            | Frontend application                |
| server/db.js       | PostgreSQL connection configuration |
| server/listener.js | PostgreSQL notification listener    |
| server/server.js   | Express and Socket.IO server        |
| .env.example       | Environment variable template       |
| .gitignore         | Ignored files configuration         |
| README.md          | Project documentation               |

---

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd real-time-db-updates
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Required Packages

```bash
npm install express socket.io pg cors dotenv
```

---

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=ordersdb
DB_PASSWORD=your_password
DB_PORT=5432

SERVER_PORT=5000
```

---

## PostgreSQL Setup

### Create Database

```sql
CREATE DATABASE ordersdb;
```

### Create Orders Table

```sql
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100),
    product_name VARCHAR(100),
    status VARCHAR(20),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Create Notification Function

```sql
CREATE OR REPLACE FUNCTION notify_order_change()
RETURNS TRIGGER AS $$
BEGIN
    PERFORM pg_notify(
        'order_changes',
        row_to_json(NEW)::text
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

### Create Trigger

```sql
CREATE TRIGGER order_trigger
AFTER INSERT OR UPDATE
ON orders
FOR EACH ROW
EXECUTE FUNCTION notify_order_change();
```

---

## Running the Application

### Start Backend Server

```bash
node server/server.js
```

Expected Output:

```text
Server Running On Port 5000
Listening for database changes...
```

### Open Client

Open the following file in your browser:

```text
client/index.html
```

---

## Testing

### Insert Record

```sql
INSERT INTO orders
(customer_name, product_name, status)
VALUES
('Piyush', 'Laptop', 'pending');
```

### Update Record

```sql
UPDATE orders
SET status = 'shipped'
WHERE customer_name = 'Piyush';
```

### Delete Record

```sql
DELETE FROM orders
WHERE customer_name = 'Piyush';
```

The client receives updates automatically without refreshing the page.

---

## Features

* Real-time database updates
* No polling mechanism
* PostgreSQL LISTEN / NOTIFY
* Socket.IO integration
* Event-driven architecture
* Lightweight implementation
* Clean project structure

---

## Design Decisions

### Why PostgreSQL LISTEN / NOTIFY?

* Native PostgreSQL feature
* Lightweight solution
* Eliminates polling overhead
* Fast event propagation

### Why Socket.IO?

* Real-time communication
* Automatic reconnection
* Easy integration with Node.js
* Supports multiple clients

---

## Scalability Considerations

Current Architecture:

```text
PostgreSQL
      │
      ▼
Node.js
      │
      ▼
Socket.IO
      │
      ▼
Clients
```

For larger systems:

```text
PostgreSQL
      │
      ▼
Kafka / RabbitMQ
      │
      ▼
Multiple Node.js Servers
      │
      ▼
Socket.IO Cluster
      │
      ▼
Clients
```

This approach allows horizontal scaling and supports a significantly larger number of concurrent clients.

---

## Future Improvements

* User Authentication
* React Frontend
* Docker Deployment
* Redis Adapter for Socket.IO
* Kafka Integration
* Monitoring and Logging
* CI/CD Pipeline

---

## Author

**Piyush Kumar**

Interview Assignment – Real-Time Database Update System

Built using PostgreSQL, Node.js, Express.js, and Socket.IO.
