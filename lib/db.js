import mongoose from "mongoose";

// Cache the connection across hot-reloads to avoid creating multiple clients.
let cached = global.mongoose;

if (!cached) cached = global.mongoose = { conn: null };

export async function connectDB() {
	if (cached.conn) return cached.conn;

	cached.conn = await mongoose.connect(process.env.MONGODB_URI);
	return cached.conn;
}
