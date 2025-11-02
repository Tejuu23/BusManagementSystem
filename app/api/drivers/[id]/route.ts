import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const driver = db.getDriverById(params.id)
    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }
    return NextResponse.json(driver)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch driver" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const driver = db.updateDriver(params.id, body)
    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }
    return NextResponse.json(driver)
  } catch (error) {
    return NextResponse.json({ error: "Failed to update driver" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    db.deleteDriver(params.id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete driver" }, { status: 500 })
  }
}
