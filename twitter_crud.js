// switch to twitterDB
use("twitterDB");

// drop existing collection for a clean run
db.tweets.drop();

// insert the tweet dataset (simulates a Kaggle Twitter sentiment import)
db.tweets.insertMany([
  { tweet_id: 1001, username: "john_doe",      text: "Feeling great today! Life is beautiful.",                          sentiment: "neutral",  likes: 120,  retweets: 15,  date: "2024-01-05" },
  { tweet_id: 1002, username: "mark_tweetz",   text: "This product is absolutely amazing, highly recommend it!",         sentiment: "positive", likes: 740,  retweets: 210, date: "2024-01-06" },
  { tweet_id: 1003, username: "sara_99",       text: "Worst customer service ever. Never buying from them again.",        sentiment: "negative", likes: 55,   retweets: 30,  date: "2024-01-07" },
  { tweet_id: 1004, username: "techguru42",    text: "Just launched my new app and the response has been overwhelming!", sentiment: "positive", likes: 980,  retweets: 320, date: "2024-01-08" },
  { tweet_id: 1005, username: "mark_tweetz",   text: "Another boring Monday. Nothing exciting happening.",               sentiment: "negative", likes: 85,   retweets: 10,  date: "2024-01-09" },
  { tweet_id: 1006, username: "news_flash",    text: "Breaking: Scientists discover a new species in the Amazon.",       sentiment: "neutral",  likes: 620,  retweets: 450, date: "2024-01-10" },
  { tweet_id: 1007, username: "foodie_dev",    text: "Had the best pasta in my life at this tiny Italian place.",        sentiment: "positive", likes: 310,  retweets: 75,  date: "2024-01-11" },
  { tweet_id: 1008, username: "crypto_hawk",   text: "Markets crashing again. This is a disaster.",                      sentiment: "negative", likes: 430,  retweets: 180, date: "2024-01-12" },
  { tweet_id: 1009, username: "daily_thought", text: "Gratitude is the key to a happy life. Stay positive everyone!",   sentiment: "positive", likes: 890,  retweets: 260, date: "2024-01-13" },
  { tweet_id: 1010, username: "mark_tweetz",   text: "Just finished reading Atomic Habits. Totally worth it.",           sentiment: "positive", likes: 560,  retweets: 140, date: "2024-01-14" },
  { tweet_id: 1011, username: "sports_fan",    text: "What a match last night! Unbelievable finish.",                    sentiment: "positive", likes: 720,  retweets: 300, date: "2024-01-15" },
  { tweet_id: 1012, username: "weather_wiz",   text: "Heavy rains expected this weekend. Stay safe everyone.",           sentiment: "neutral",  likes: 190,  retweets: 88,  date: "2024-01-16" },
  { tweet_id: 1013, username: "dev_diary",     text: "Debugging for 5 hours straight. Found a missing semicolon.",       sentiment: "negative", likes: 1200, retweets: 500, date: "2024-01-17" },
  { tweet_id: 1014, username: "travel_vibes",  text: "Sunsets in Santorini are something else. Pure magic.",             sentiment: "positive", likes: 1450, retweets: 600, date: "2024-01-18" },
  { tweet_id: 1015, username: "fitness_first", text: "Completed my first marathon today! Dreams do come true.",          sentiment: "positive", likes: 2100, retweets: 870, date: "2024-01-19" }
]);
print("Dataset imported: 15 tweet records inserted into twitterDB.tweets");

// verify the import — peek at the first 5 documents
print("\n--- First 5 tweets (import verification) ---");
db.tweets.find().limit(5).forEach(printjson);


// find every tweet that was labelled as positive
print("\n--- All tweets with sentiment: positive ---");
db.tweets.find({ sentiment: "positive" }).forEach(printjson);

// fetch a specific tweet using its ID
print("\n--- Tweet with tweet_id 1001 ---");
db.tweets.find({ tweet_id: 1001 }).forEach(printjson);

// viral tweets — more than 500 likes
print("\n--- Tweets with more than 500 likes ---");
db.tweets.find({ likes: { $gt: 500 } }).forEach(printjson);

// all tweets from a particular user
print("\n--- All tweets by mark_tweetz ---");
db.tweets.find({ username: "mark_tweetz" }).forEach(printjson);

// lightweight overview — just who tweeted and how it was received
print("\n--- Username and sentiment of all tweets ---");
db.tweets.find({}, { _id: 0, username: 1, sentiment: 1 }).forEach(printjson);


// tweet 1001 was re-analysed and the sentiment corrected to positive
db.tweets.updateOne(
  { tweet_id: 1001 },
  { $set: { sentiment: "positive" } }
);
print("\n3.1  Updated sentiment of tweet_id 1001 to positive.");

// tag every tweet with a general category for future filtering
db.tweets.updateMany(
  {},
  { $set: { category: "general" } }
);
print("3.2  Added category: general to all tweets.");

// upsert for tweet_id 2001 — updates if it exists, inserts if it doesn't
db.tweets.updateOne(
  { tweet_id: 2001 },
  { $set: { tweet_id: 2001, username: "new_user", text: "Hello Twitter!", sentiment: "positive", likes: 0, retweets: 0, date: "2024-02-01", category: "general" } },
  { upsert: true }
);
print("3.3  Upsert: tweet_id 2001 was inserted since it did not exist.");


// this tweet violated community guidelines and was taken down
db.tweets.deleteOne({ tweet_id: 1003 });
print("\n4.1  Deleted tweet with tweet_id 1003.");


// final state of the collection
print("\n--- Final: All Tweets ---");
db.tweets.find({}, { _id: 0 }).forEach(printjson);
