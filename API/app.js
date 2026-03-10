const mongoose = require("mongoose");
const uri =
  "mongodb+srv://jeelpateldev:myfirstapi@main.yjtfnot.mongodb.net/?retryWrites=true&w=majority&appName=Main";

async function run() {
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");

    // Get list of collections
    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();

    if (collections.length === 0) {
      console.log("No collections found.");
    } else {
      // Print each collection name
      collections.forEach((collection) => {
        console.log(collection.name);
      });
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    // Close the connection when finished
    await mongoose.connection.close();
    console.log("Disconnected from MongoDB");
  }
}

run().catch(console.error);
