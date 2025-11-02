import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const bus = db.getBusById(params.id)
    if (!bus) {
      return NextResponse.json({ error: "Bus not found" }, { status: 404 })
    }
    return NextResponse.json(bus)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bus" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const bus = db.updateBus(params.id, body)
    if (!bus) {
      return NextResponse.json({ error: "Bus not found" }, { status: 404 })
    }
    return NextResponse.json(bus)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update bus" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    db.deleteBus(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete bus" }, { status: 500 })
  }
}
