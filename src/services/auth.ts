import { AxiosError } from "axios";

import { LoginFormData, RegisterFormData } from "@/types/common.types";
import axiosInstance from "@/lib/axios/axios";

export const authService = {
  // Login
  login: async (credentials: LoginFormData) => {
    console.log("auth-token==", localStorage.getItem("auth-token"));
    console.log("credentials===", credentials);

    try {
      console.log("Attempting to login with credentials:", credentials);
      const response = await axiosInstance.post("/login", {
        email: credentials.email,
        password: credentials.password,
      });
      console.log("repone====", response);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to login");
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
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to register");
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
    try {
      console.log("Adding Employee with data:", data);
      const response = await axiosInstance.post("employees", data);
      console.log("Add Employee Response:", response);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to add employee");
      }
      throw new Error("Failed to add employee");
    }
  },

  getEmployees: async () => {
    try {
      const response = await axiosInstance.get("employees");
      console.log("Get Employees Response:", response);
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
    console.log("Uploading photo for user ID:", userId);
    const formData = new FormData();
    formData.append("employeeId", userId);
    formData.append("image", photo);
    console.log("photo file=====", photo);
    console.log("formdata========", formData);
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
      console.log("Upload Photo Response:", response);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError && error.response?.data) {
        const apiError = error.response.data;
        throw new Error(apiError.message || "Failed to upload photo");
      }
      throw new Error("Failed to upload photo");
    }
  },
};
