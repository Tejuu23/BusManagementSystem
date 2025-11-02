import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const routeId = searchParams.get("routeId")
    const date = searchParams.get("date")

    let schedules = db.getSchedules()

    if (routeId) {
      schedules = schedules.filter((s) => s.routeId === routeId)
    }
    if (date) {
      schedules = schedules.filter((s) => s.date === date)
    }

    return NextResponse.json(schedules)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch schedules" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const schedule = db.addSchedule(body)
    return NextResponse.json(schedule, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create schedule" }, { status: 500 })
  }
}
