import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export async function GET(req, { params }) {
    try {
        const { id } = params;
        const productsCollection = await dbConnect("products");
        const product = await productsCollection.findOne({ _id: new ObjectId(id) });

        if (!product) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        return NextResponse.json(product);
    } catch (err) {
        console.error("Fetch product error:", err);
        return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
    }
}
