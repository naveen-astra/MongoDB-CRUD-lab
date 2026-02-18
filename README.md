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

##Screenshots


<img width="807" height="657" alt="Screenshot 2026-02-18 102911" src="https://github.com/user-attachments/assets/a6a55eca-5e74-4095-9439-8ea6851ec6c6" />

<img width="604" height="468" alt="Screenshot 2026-02-18 103017" src="https://github.com/user-attachments/assets/5e9c9abf-dbc6-4a1e-9aac-5e380795ae23" />

<img width="642" height="406" alt="Screenshot 2026-02-18 105244" src="https://github.com/user-attachments/assets/15ddbcab-bc17-4628-8bb4-f5bf94b416d1" />

<img width="466" height="487" alt="Screenshot 2026-02-18 103128" src="https://github.com/user-attachments/assets/6a3351c8-741f-40ef-b164-2b58b214d78e" />

<img width="558" height="502" alt="Screenshot 2026-02-18 103101" src="https://github.com/user-attachments/assets/a42cd755-72cb-4794-acb4-a62ec1e682fb" />

<img width="545" height="455" alt="Screenshot 2026-02-18 112838" src="https://github.com/user-attachments/assets/442fe739-a9f4-480a-92fb-17afafab5411" />

<img width="652" height="514" alt="Screenshot 2026-02-18 190143" src="https://github.com/user-attachments/assets/38d7eb13-1c70-440f-bc03-07d4e8996e0c" />

<img width="606" height="462" alt="Screenshot 2026-02-18 190138" src="https://github.com/user-attachments/assets/bbf16a41-5a60-4a13-b5ca-dc81f3bd3a79" />

<img width="607" height="478" alt="Screenshot 2026-02-18 190133" src="https://github.com/user-attachments/assets/1cd5897c-5db1-4ee2-8943-095ca1118146" />

<img width="624" height="487" alt="Screenshot 2026-02-18 190126" src="https://github.com/user-attachments/assets/8bd47561-729b-4ad9-83dc-45684c499e65" />

<img width="619" height="404" alt="Screenshot 2026-02-18 190118" src="https://github.com/user-attachments/assets/92dd25a1-2e8a-4567-88cf-c00bb520144b" />
<img width="598" height="418" alt="Screenshot 2026-02-18 190112" src="https://github.com/user-attachments/assets/282702b5-409e-4061-b5bc-e5438ec5d07a" />
<img width="450" height="514" alt="Screenshot 2026-02-18 190014" src="https://github.com/user-attachments/assets/63bff9ee-0246-4a87-bc81-6f6cdb400ca6" />
<img width="628" height="488" alt="Screenshot 2026-02-18 190007" src="https://github.com/user-attachments/assets/aaa9b296-8aaf-4a47-ada8-800e66f52d9f" />
<img width="550" height="383" alt="Screenshot 2026-02-18 185957" src="https://github.com/user-attachments/assets/bae392b6-66ed-44eb-83e3-14f8d62b2bfc" />

