# SwiftParcel: Courier Booking and Tracking

## Run
1. Start MongoDB locally, or put an Atlas connection string in MONGO_URI.
2. Backend: `cd backend && npm install && cp .env.example .env && npm run seed && npm start`
3. Frontend: `cd frontend && npm install && cp .env.example .env && npm run dev`
4. Agent account: register, then in mongosh:
   `use swiftparcel` and `db.Customer.updateOne({email:"agent@test.com"},{$set:{role:"agent"}})`

## Richardson Maturity Model: Level 2
Resources have their own URIs and use HTTP verbs and status codes correctly.
It is not Level 3 because responses carry no hypermedia (HATEOAS) links.

## Bundle size (fill from your build)
| Build | Main JS size |
|---|---|
| Before lazy loading | |
| After lazy loading | |

## GET /hubs timing (fill from Postman)
| Run | MISS (ms) | HIT (ms) |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| Average | | |

Interpretation:

## Scaling to 3 instances
Each instance has its own node-cache, so invalidating one leaves the others serving stale hubs for up to 60 s.
In-process events stay inside one instance and are lost if it crashes before the notification finishes.
Use Redis as a shared cache and a durable queue (BullMQ or RabbitMQ) with separate workers.
This keeps API instances stateless, so any instance can serve any request.
