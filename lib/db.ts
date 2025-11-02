// In-memory database with localStorage persistence
interface StoredData {
  buses: any[]
  routes: any[]
  schedules: any[]
  bookings: any[]
  drivers: any[]
  users: any[]
  maintenance: any[]
}

const STORAGE_KEY = "bus_management_db"

// Initialize with mock data
const initialData: StoredData = {
  buses: [
    { id: "1", number: "BUS-001", capacity: 50, type: "AC", status: "active", lastMaintenance: "2025-10-15" },
    { id: "2", number: "BUS-002", capacity: 45, type: "AC", status: "active", lastMaintenance: "2025-10-10" },
    { id: "3", number: "BUS-003", capacity: 40, type: "Non-AC", status: "maintenance", lastMaintenance: "2025-10-20" },
  ],
  routes: [
    {
      id: "1",
      name: "Route 101",
      startPoint: "City Center",
      endPoint: "Airport",
      distance: 25,
      estimatedTime: 45,
      stops: ["Central Station", "Market Square", "Highway Junction", "Airport Terminal"],
    },
    {
      id: "2",
      name: "Route 102",
      startPoint: "Downtown",
      endPoint: "University",
      distance: 15,
      estimatedTime: 30,
      stops: ["Downtown Station", "Shopping Mall", "Hospital", "University Gate"],
    },
    {
      id: "3",
      name: "Route 103",
      startPoint: "Railway Station",
      endPoint: "Bus Terminal",
      distance: 8,
      estimatedTime: 20,
      stops: ["Railway Station", "City Hall", "Bus Terminal"],
    },
  ],
  schedules: [
    {
      id: "1",
      routeId: "1",
      busId: "1",
      driverId: "1",
      departureTime: "08:00",
      arrivalTime: "08:45",
      date: "2025-10-29",
      availableSeats: 15,
      totalSeats: 50,
      fare: 250,
    },
    {
      id: "2",
      routeId: "1",
      busId: "2",
      driverId: "2",
      departureTime: "10:00",
      arrivalTime: "10:45",
      date: "2025-10-29",
      availableSeats: 20,
      totalSeats: 45,
      fare: 250,
    },
    {
      id: "3",
      routeId: "2",
      busId: "1",
      driverId: "1",
      departureTime: "14:00",
      arrivalTime: "14:30",
      date: "2025-10-29",
      availableSeats: 30,
      totalSeats: 50,
      fare: 150,
    },
  ],
  bookings: [],
  drivers: [
    {
      id: "1",
      name: "John Smith",
      licenseNumber: "DL-2024-001",
      phone: "+1-555-0101",
      status: "active",
      assignedBusId: "1",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      licenseNumber: "DL-2024-002",
      phone: "+1-555-0102",
      status: "active",
      assignedBusId: "2",
    },
    {
      id: "3",
      name: "Mike Davis",
      licenseNumber: "DL-2024-003",
      phone: "+1-555-0103",
      status: "inactive",
      assignedBusId: "3",
    },
  ],
  users: [],
  maintenance: [
    {
      id: "1",
      busId: "1",
      type: "Regular",
      date: "2025-10-15",
      cost: 5000,
      status: "completed",
      notes: "Oil change and filter replacement",
    },
    {
      id: "2",
      busId: "2",
      type: "Inspection",
      date: "2025-10-20",
      cost: 2000,
      status: "pending",
      notes: "Safety inspection",
    },
  ],
}

export class Database {
  private data: StoredData

  constructor() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY)
      this.data = stored ? JSON.parse(stored) : initialData
    } else {
      this.data = initialData
    }
  }

  private save() {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data))
    }
  }

  // Buses
  getBuses() {
    return this.data.buses
  }

  getBusById(id: string) {
    return this.data.buses.find((b) => b.id === id)
  }

  addBus(bus: any) {
    const newBus = { ...bus, id: Date.now().toString() }
    this.data.buses.push(newBus)
    this.save()
    return newBus
  }

  updateBus(id: string, updates: any) {
    const bus = this.data.buses.find((b) => b.id === id)
    if (bus) {
      Object.assign(bus, updates)
      this.save()
    }
    return bus
  }

  deleteBus(id: string) {
    this.data.buses = this.data.buses.filter((b) => b.id !== id)
    this.save()
  }

  // Routes
  getRoutes() {
    return this.data.routes
  }

  getRouteById(id: string) {
    return this.data.routes.find((r) => r.id === id)
  }

  addRoute(route: any) {
    const newRoute = { ...route, id: Date.now().toString() }
    this.data.routes.push(newRoute)
    this.save()
    return newRoute
  }

  updateRoute(id: string, updates: any) {
    const route = this.data.routes.find((r) => r.id === id)
    if (route) {
      Object.assign(route, updates)
      this.save()
    }
    return route
  }

  deleteRoute(id: string) {
    this.data.routes = this.data.routes.filter((r) => r.id !== id)
    this.save()
  }

  // Schedules
  getSchedules() {
    return this.data.schedules
  }

  getScheduleById(id: string) {
    return this.data.schedules.find((s) => s.id === id)
  }

  addSchedule(schedule: any) {
    const newSchedule = { ...schedule, id: Date.now().toString() }
    this.data.schedules.push(newSchedule)
    this.save()
    return newSchedule
  }

  updateSchedule(id: string, updates: any) {
    const schedule = this.data.schedules.find((s) => s.id === id)
    if (schedule) {
      Object.assign(schedule, updates)
      this.save()
    }
    return schedule
  }

  deleteSchedule(id: string) {
    this.data.schedules = this.data.schedules.filter((s) => s.id !== id)
    this.save()
  }

  // Bookings
  getBookings() {
    return this.data.bookings
  }

  getBookingById(id: string) {
    return this.data.bookings.find((b) => b.id === id)
  }

  getBookingsByPassenger(email: string) {
    return this.data.bookings.filter((b) => b.passengerEmail === email)
  }

  addBooking(booking: any) {
    const newBooking = { ...booking, id: Date.now().toString() }
    this.data.bookings.push(newBooking)
    this.save()
    return newBooking
  }

  updateBooking(id: string, updates: any) {
    const booking = this.data.bookings.find((b) => b.id === id)
    if (booking) {
      Object.assign(booking, updates)
      this.save()
    }
    return booking
  }

  cancelBooking(id: string) {
    const booking = this.data.bookings.find((b) => b.id === id)
    if (booking) {
      booking.status = "cancelled"
      this.save()
    }
    return booking
  }

  // Drivers
  getDrivers() {
    return this.data.drivers
  }

  getDriverById(id: string) {
    return this.data.drivers.find((d) => d.id === id)
  }

  addDriver(driver: any) {
    const newDriver = { ...driver, id: Date.now().toString() }
    this.data.drivers.push(newDriver)
    this.save()
    return newDriver
  }

  updateDriver(id: string, updates: any) {
    const driver = this.data.drivers.find((d) => d.id === id)
    if (driver) {
      Object.assign(driver, updates)
      this.save()
    }
    return driver
  }

  deleteDriver(id: string) {
    this.data.drivers = this.data.drivers.filter((d) => d.id !== id)
    this.save()
  }

  // Users
  getUsers() {
    return this.data.users
  }

  getUserByEmail(email: string) {
    return this.data.users.find((u) => u.email === email)
  }

  addUser(user: any) {
    const newUser = { ...user, id: Date.now().toString() }
    this.data.users.push(newUser)
    this.save()
    return newUser
  }

  // Maintenance
  getMaintenance() {
    return this.data.maintenance
  }

  getMaintenanceByBus(busId: string) {
    return this.data.maintenance.filter((m) => m.busId === busId)
  }

  addMaintenance(maintenance: any) {
    const newMaintenance = { ...maintenance, id: Date.now().toString() }
    this.data.maintenance.push(newMaintenance)
    this.save()
    return newMaintenance
  }

  updateMaintenance(id: string, updates: any) {
    const maintenance = this.data.maintenance.find((m) => m.id === id)
    if (maintenance) {
      Object.assign(maintenance, updates)
      this.save()
    }
    return maintenance
  }
}

export const db = new Database()
