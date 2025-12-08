import { AxiosError } from "axios";

import { LoginFormData, RegisterFormData } from "@/types/common.types";
import axiosInstance from "@/lib/axios/axios";
import getPublicIp from "@/utils/getPublicIp";

export const authService = {
  // Login
  login: async (credentials: LoginFormData) => {
    try {
      const response = await axiosInstance.post(
        "/login",
        {
          email: credentials.email,
          password: credentials.password,
        },
        {
          headers: {
            "x-device-type": "web",
          },
        }
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data || error.response.data.error;
        throw new Error(apiError.error || "Failed to login");
      }
      throw new Error("Failed to login");
    }
  },
  // Register
  register: async (data: RegisterFormData) => {
    try {
      const response = await axiosInstance.post("register", {
        orgName: data.organizationName,
        address: data.organizationAddress,
        user: {
          name: data.adminName,
          email: data.adminEmail,
          password: data.password,
        },
      });
      return response.data;
    } catch (error) {
      console.log("Register error caught in service:", error);
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data || error.response.data.error;
        console.log("API Error details:", apiError);
        throw new Error(apiError.error || "Failed to register");
      }
      throw new Error("Failed to register");
    }
  },

  // Logout
  logout: async (): Promise<void> => {
    throw new Error("Not implemented");
  },

  // Get Attendance Report
  getAttendanceReport: async (
    name: string,
    startDate: string,
    endDate: string
  ) => {
    try {
      const response = await axiosInstance.get("attendance/history", {
        params: {
          name: name,
          startDate: startDate,
          endDate: endDate,
        },
      });
      return response?.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to get attendance report");
      }
      throw new Error("Failed to get attendance report");
    }
  },

  // Get Roles
  getRoles: () => axiosInstance.get("roles"),
  addRole: async (title: string) => {
    try {
      const response = await axiosInstance.post("roles", { title });

      return response?.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to add role");
      }
      throw new Error("Failed to add role");
    }
  },

  addEmployee: async (data: any) => {
    const publicIp = await getPublicIp();
    try {
      const response = await axiosInstance.post("employees", data, {
        headers: {
          ...(publicIp && { "x-client-ip": publicIp }),
        },
      });
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data.detail;
        const message =
          typeof apiError === "string"
            ? apiError
            : apiError?.message || "Failed to add employee";

        throw new Error(message);
      }

      throw new Error("Failed to add employee");
    }
  },

  getEmployees: async () => {
    try {
      const response = await axiosInstance.get("employees");
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to fetch employees");
      }
      throw new Error("Failed to fetch employees");
    }
  },

  uploadPhoto: async (photo: File, userId: string) => {
    const formData = new FormData();
    formData.append("employeeId", userId);
    formData.append("image", photo);
    try {
      const response = await axiosInstance.post(
        "employees/upload-photo",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to upload photo");
      }
      throw new Error("Failed to upload photo");
    }
  },

  updateValidationType: async ({
    validationType,
    radius,
    center,
  }: {
    validationType: "ip" | "geofence" | "both" | "none";
    radius?: number;
    center?: { lat: number; lng: number };
  }) => {
    const publicIp = await getPublicIp();

    try {
      // Build request body dynamically
      const payload: any = { validationType };

      if (validationType === "geofence" || validationType === "both") {
        payload.radius = radius;
        payload.center = center;
      }
      const response = await axiosInstance.post(
        "/updateValidationType",
        payload,
        {
          headers: {
            ...(publicIp && { "x-client-ip": publicIp }),
          },
        }
      );

      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to update validation type");
      }
      throw new Error("Failed to update validation type");
    }
  },
};
