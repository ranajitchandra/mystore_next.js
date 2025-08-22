import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { getServerSession } from "next-auth/next";
import cloudinary from "@/lib/cloudinary";
import { authOptions } from "@/lib/authOptions";

export async function POST(req) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { name, description, price, image } = await req.json();
        if (!name || !description || !price || !image)
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });

        // Upload image to Cloudinary
        const uploadedImage = await cloudinary.uploader.upload(image, {
            folder: "products",
        });

        const productsCollection = await dbConnect("products");
        const result = await productsCollection.insertOne({
            name,
            description,
            price: parseFloat(price),
            image: uploadedImage.secure_url, // store the Cloudinary URL
            createdAt: new Date(),
            createdBy: session.user.email,
        });

        return NextResponse.json({ message: "Product added", productId: result.insertedId });
    } catch (err) {
        console.error("Add product error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function GET() {
    try {
        const productsCollection = await dbConnect("products");
        const products = await productsCollection.find({}).toArray();

        return NextResponse.json(products);
    } catch (err) {
        console.error("Fetch products error:", err);
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}
