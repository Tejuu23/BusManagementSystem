import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const busId = searchParams.get("busId")

    let maintenance = db.getMaintenance()

    if (busId) {
      maintenance = maintenance.filter((m) => m.busId === busId)
    }

    return NextResponse.json(maintenance)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch maintenance records" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const maintenance = db.addMaintenance(body)
    return NextResponse.json(maintenance, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create maintenance record" }, { status: 500 })
  }
}
