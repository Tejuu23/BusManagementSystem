import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const route = db.getRouteById(params.id)
    if (!route) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 })
    }
    return NextResponse.json(route)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch route" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const route = db.updateRoute(params.id, body)
    if (!route) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 })
    }
    return NextResponse.json(route)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update route" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    db.deleteRoute(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete route" }, { status: 500 })
  }
}
