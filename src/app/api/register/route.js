import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";

export async function POST(req) {
    try {
        const body = await req.json();
        const { name, email, password } = body;

        if (!name || !email || !password) {
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }

        const usersCollection = await dbConnect("users");

        const existing = await usersCollection.findOne({ email });
        if (existing) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        const hashed = await bcrypt.hash(password, 10);

        const result = await usersCollection.insertOne({
            name,
            email,
            password: hashed,
            createdAt: new Date(),
        });

        return NextResponse.json({ message: "User registered", userId: result.insertedId });
    } catch (err) {
        console.error("Register error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
