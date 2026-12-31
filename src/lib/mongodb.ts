import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("Please add MONGODB_URI to .env.local");
}

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached = (global.mongooseCache ??= {
  connection: null,
  promise: null,
});

const connectDB = async () => {
  if (cached.connection) {
    return cached.connection;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, { dbName: "desi-cooker" });
  }

  try {
    cached.connection = await cached.promise;
    return cached.connection;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
};
export default connectDB;
