// switch to the library database
use("libraryDB");

// drop old data so we always start clean when re-running
db.books.drop();
db.members.drop();

// add 10 books across different categories
db.books.insertMany([
  { book_id: 301, title: "A Brief History of Time",      author: "Stephen Hawking",  category: "Science",   price: 350 },
  { book_id: 302, title: "Sapiens",                      author: "Yuval Noah Harari",category: "History",   price: 400 },
  { book_id: 303, title: "The Great Gatsby",             author: "F. Scott Fitzgerald", category: "Fiction", price: 250 },
  { book_id: 304, title: "The Selfish Gene",             author: "Richard Dawkins",  category: "Science",   price: 320 },
  { book_id: 305, title: "To Kill a Mockingbird",        author: "Harper Lee",       category: "Fiction",   price: 280 },
  { book_id: 306, title: "Thinking, Fast and Slow",      author: "Daniel Kahneman",  category: "Psychology",price: 450 },
  { book_id: 307, title: "Guns, Germs and Steel",        author: "Jared Diamond",    category: "History",   price: 375 },
  { book_id: 308, title: "The Alchemist",                author: "Paulo Coelho",     category: "Fiction",   price: 199 },
  { book_id: 309, title: "Cosmos",                       author: "Carl Sagan",       category: "Science",   price: 410 },
  { book_id: 310, title: "Rich Dad Poor Dad",            author: "Robert Kiyosaki",  category: "Finance",   price: 299 }
]);
print("Inserted 10 book records.");

// add 5 library members with different membership types
db.members.insertMany([
  { member_id: 201, name: "Arjun Sharma",   membership_type: "Premium",  books_issued: 3 },
  { member_id: 202, name: "Priya Nair",     membership_type: "Standard", books_issued: 0 },
  { member_id: 203, name: "Ravi Kumar",     membership_type: "Premium",  books_issued: 5 },
  { member_id: 204, name: "Sunita Patel",   membership_type: "Standard", books_issued: 1 },
  { member_id: 205, name: "Kavitha Reddy",  membership_type: "Premium",  books_issued: 2 }
]);
print("Inserted 5 member records.");


// find all books that belong to the Science category
print("\n--- 2.1  Books in the Science category ---");
db.books.find({ category: "Science" }).forEach(printjson);

// look up a specific book by its ID
print("\n--- 2.2  Book with book_id 302 ---");
db.books.find({ book_id: 302 }).forEach(printjson);

// books that cost more than 300
print("\n--- 2.3  Books priced above 300 ---");
db.books.find({ price: { $gt: 300 } }).forEach(printjson);

// only premium members get extra borrowing privileges
print("\n--- 2.4  Members with Premium membership ---");
db.members.find({ membership_type: "Premium" }).forEach(printjson);

// quick overview — just title and category, nothing else
print("\n--- 2.5  Title and category of all books ---");
db.books.find({}, { _id: 0, title: 1, category: 1 }).forEach(printjson);


// the price of book 301 was revised by the publisher
db.books.updateOne(
  { book_id: 301 },
  { $set: { price: 450 } }
);
print("\n3.1  Updated price of book_id 301 to 450.");

// mark all books as available in the library right now
db.books.updateMany(
  {},
  { $set: { availability: "yes" } }
);
print("3.2  Added availability: yes to all books.");

// each member has issued one more book since last update
db.members.updateMany(
  {},
  { $inc: { books_issued: 1 } }
);
print("3.3  Increased books_issued count of all members by 1.");

// book 305 was re-shelved under a more accurate category
db.books.updateOne(
  { book_id: 305 },
  { $set: { category: "Literature" } }
);
print("3.4  Changed category of book_id 305 to Literature.");

// upsert for book 320 — update its price if it exists, otherwise add it as a new book
db.books.updateOne(
  { book_id: 320 },
  { $set: { book_id: 320, title: "New Horizons", author: "Unknown", category: "Science", price: 500 } },
  { upsert: true }
);
print("3.5  Upsert: book_id 320 was inserted or updated with price 500.");


// book 308 was lost and removed from the catalog
db.books.deleteOne({ book_id: 308 });
print("\n4.1  Deleted book with book_id 308.");

// members who never issued a book are removed from the system
db.members.deleteMany({ books_issued: { $lt: 1 } });
print("4.2  Deleted members with books_issued less than 1.");

// book 301's availability field is no longer needed, remove it
db.books.updateOne(
  { book_id: 301 },
  { $unset: { availability: "" } }
);
print("4.3  Removed availability field from book_id 301.");


// final snapshot of what's in the database
print("\n--- Final: All Books ---");
db.books.find({}, { _id: 0 }).forEach(printjson);

print("\n--- Final: All Members ---");
db.members.find({}, { _id: 0 }).forEach(printjson);
