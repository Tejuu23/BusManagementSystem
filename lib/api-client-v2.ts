import { API_ENDPOINTS } from "./api-config"

interface ApiResponse<T> {
  data?: T
  error?: string
  message?: string
}

class ApiClient {
  private async request<T>(url: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      })

      const data = await response.json()

      if (!response.ok) {
        return {
          error: data.error || "An error occurred",
        }
      }

      return {
        data: data as T,
        message: data.message,
      }
    } catch (error) {
      return {
        error: error instanceof Error ? error.message : "Network error",
      }
    }
  }

  // Auth
  async signup(userData: any) {
    return this.request(API_ENDPOINTS.AUTH_SIGNUP, {
      method: "POST",
      body: JSON.stringify(userData),
    })
  }

  async login(email: string, password: string) {
    return this.request(API_ENDPOINTS.AUTH_LOGIN, {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  }

  async getUser(id: string) {
    return this.request(API_ENDPOINTS.AUTH_USER(id))
  }

  // Buses
  async getBuses() {
    return this.request(API_ENDPOINTS.BUSES)
  }

  async getBusById(id: string) {
    return this.request(API_ENDPOINTS.BUS_BY_ID(id))
  }

  async createBus(busData: any) {
    return this.request(API_ENDPOINTS.BUSES, {
      method: "POST",
      body: JSON.stringify(busData),
    })
  }

  async updateBus(id: string, busData: any) {
    return this.request(API_ENDPOINTS.BUS_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(busData),
    })
  }

  async deleteBus(id: string) {
    return this.request(API_ENDPOINTS.BUS_BY_ID(id), {
      method: "DELETE",
    })
  }

  // Routes
  async getRoutes() {
    return this.request(API_ENDPOINTS.ROUTES)
  }

  async getRouteById(id: string) {
    return this.request(API_ENDPOINTS.ROUTE_BY_ID(id))
  }

  async createRoute(routeData: any) {
    return this.request(API_ENDPOINTS.ROUTES, {
      method: "POST",
      body: JSON.stringify(routeData),
    })
  }

  async updateRoute(id: string, routeData: any) {
    return this.request(API_ENDPOINTS.ROUTE_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(routeData),
    })
  }

  async deleteRoute(id: string) {
    return this.request(API_ENDPOINTS.ROUTE_BY_ID(id), {
      method: "DELETE",
    })
  }

  // Schedules
  async getSchedules(filters?: { routeId?: string; busId?: string }) {
    let url = API_ENDPOINTS.SCHEDULES
    if (filters) {
      const params = new URLSearchParams()
      if (filters.routeId) params.append("routeId", filters.routeId)
      if (filters.busId) params.append("busId", filters.busId)
      if (params.toString()) url += `?${params.toString()}`
    }
    return this.request(url)
  }

  async getScheduleById(id: string) {
    return this.request(API_ENDPOINTS.SCHEDULE_BY_ID(id))
  }

  async createSchedule(scheduleData: any) {
    return this.request(API_ENDPOINTS.SCHEDULES, {
      method: "POST",
      body: JSON.stringify(scheduleData),
    })
  }

  async updateSchedule(id: string, scheduleData: any) {
    return this.request(API_ENDPOINTS.SCHEDULE_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(scheduleData),
    })
  }

  // Bookings
  async getBookings(userId?: string) {
    let url = API_ENDPOINTS.BOOKINGS
    if (userId) url += `?userId=${userId}`
    return this.request(url)
  }

  async getBookingById(id: string) {
    return this.request(API_ENDPOINTS.BOOKING_BY_ID(id))
  }

  async createBooking(bookingData: any) {
    return this.request(API_ENDPOINTS.BOOKINGS, {
      method: "POST",
      body: JSON.stringify(bookingData),
    })
  }

  async cancelBooking(id: string) {
    return this.request(API_ENDPOINTS.BOOKING_BY_ID(id), {
      method: "DELETE",
    })
  }

  // Drivers
  async getDrivers() {
    return this.request(API_ENDPOINTS.DRIVERS)
  }

  async getDriverById(id: string) {
    return this.request(API_ENDPOINTS.DRIVER_BY_ID(id))
  }

  async createDriver(driverData: any) {
    return this.request(API_ENDPOINTS.DRIVERS, {
      method: "POST",
      body: JSON.stringify(driverData),
    })
  }

  async updateDriver(id: string, driverData: any) {
    return this.request(API_ENDPOINTS.DRIVER_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(driverData),
    })
  }

  // Maintenance
  async getMaintenance(busId?: string) {
    let url = API_ENDPOINTS.MAINTENANCE
    if (busId) url += `?busId=${busId}`
    return this.request(url)
  }

  async getMaintenanceById(id: string) {
    return this.request(API_ENDPOINTS.MAINTENANCE_BY_ID(id))
  }

  async createMaintenance(maintenanceData: any) {
    return this.request(API_ENDPOINTS.MAINTENANCE, {
      method: "POST",
      body: JSON.stringify(maintenanceData),
    })
  }

  async updateMaintenance(id: string, maintenanceData: any) {
    return this.request(API_ENDPOINTS.MAINTENANCE_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(maintenanceData),
    })
  }

  // Health check
  async checkHealth() {
    return this.request(API_ENDPOINTS.HEALTH)
  }
}

export const apiClient = new ApiClient()
