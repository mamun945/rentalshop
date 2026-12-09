"use cache";
import { User } from "@/app/components/dashboard/admin/UsersTable";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

//admin get all users api
export const getAllusers = async () => {
  const res = await fetch(`${BASE_URL}/users`)
  return res.json();
}

//users role update api
export const userRoleUpdate = async (userId: string, role: User["role"]) => {
  const res = await fetch(
    `${BASE_URL}/users/${userId}/role`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role }),
    }
  );
  return res.json();
}

//users delete api
export const userDelete = async (userId: string) => {
  const res = await fetch(
    `${BASE_URL}/users/${userId}`,
    {
      method: "DELETE",
    }
  );
  return res.json();
}

//get all equipments 
export const getAllEquipments = async () => {
  const res = await fetch(`${BASE_URL}/equipments`,{
    cache: 'no-store'},
  )
  return res.json();
}

type tStatus = {
  status: 'rejected' | 'approved' | 'pending'
}
//equipment status update 
export const equipmentStatusUpdate = async (userId: string, status: tStatus['status']) => {
  const res = await fetch(
    `${BASE_URL}/equipments/${userId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    }
  );
  return res.json();
}


//payment data base theke all rentals get 
export async function getAllRentals() {
  try {
    const response = await fetch(`${BASE_URL}/rentals`, {
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        data: [],
      };
    }

    return data;

  } catch (error) {
    console.error("Get All Rentals Error:", error);

    return {
      success: false,
      data: [],
    };
  }
}


//booking status 
export const getBookingStatus = async (rentalId: string, status: string) => {
  const response = await fetch(
    `${BASE_URL}/rentals/${rentalId}/booking-status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        bookingStatus: status,
      }),
    }
  );

  return response.json()
}



