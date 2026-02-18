# MongoDB CRUD Lab

A hands-on MongoDB CRUD lab covering three real-world scenarios, implemented using the MongoDB Shell (`mongosh`).

## How to Run

```bash
mongosh hospital_crud.js
mongosh library_crud.js
mongosh twitter_crud.js
```

---

## Question 1 — Hospital Management System (`hospital_crud.js`)

**Database:** `hospitalDB`  
**Collections:** `patients`, `doctors`

### Schema
| Collection | Fields |
|---|---|
| patients | patient_id, name, age, disease, contact |
| doctors | doctor_id, name, specialization, experience |

### Operations Covered
- **Create:** 10 patients (IDs 501–510), 6 doctors
- **Read:** Filter by disease, ID lookup, age > 50, experience > 8, projection
- **Update:** `$set`, `$inc`, `$unset`, upsert demo
- **Delete:** `deleteOne`, `deleteMany`

---

## Question 2 — Library Management System (`library_crud.js`)

**Database:** `libraryDB`  
**Collections:** `books`, `members`

### Schema
| Collection | Fields |
|---|---|
| books | book_id, title, author, category, price |
| members | member_id, name, membership_type, books_issued |

### Operations Covered
- **Create:** 10 books (IDs 301–310), 5 members
- **Read:** Filter by category, ID lookup, price > 300, membership type, projection
- **Update:** `$set`, `$inc`, upsert for book_id 320
- **Delete:** `deleteOne`, `deleteMany`, `$unset`

---

## Question 3 — Twitter Sentiment Dataset (`twitter_crud.js`)

**Database:** `twitterDB`  
**Collections:** `tweets`

### Schema
| Field | Type |
|---|---|
| tweet_id | number |
| username | string |
| text | string |
| sentiment | string (positive / negative / neutral) |
| likes | number |
| retweets | number |
| date | string |

### Dataset
15 sample tweets in `tweets.json` (simulates a Kaggle Twitter sentiment import).  
Imported via `insertMany` (equivalent to `mongoimport --jsonArray`).

### Operations Covered
- **Create/Import:** 15 tweet records
- **Read:** Filter by sentiment, ID lookup, likes > 500, by username, projection
- **Update:** `$set` on single doc, `$set` on all docs, upsert for tweet_id 2001
- **Delete:** `deleteOne`

---

## MongoDB Operators Used

| Operator | Purpose |
|---|---|
| `$set` | Set / update a field value |
| `$unset` | Remove a field from a document |
| `$inc` | Increment a numeric field |
| `$gt`, `$lt` | Greater than / less than comparisons |
| `upsert: true` | Insert if document doesn't exist, update if it does |
