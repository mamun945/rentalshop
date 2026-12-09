import { EquipmentData } from "../type/type";
import { getSeverSession } from "../userSession/session";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

// add equipments post api call
export const addEquipment = async (data:EquipmentData) => {
  const res = await fetch(`${BASE_URL}/add-equipments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to add equipment");
  }

  return res.json();
};

//userId diye equipment get api call 
export const getEquipment = async () => {
  const user = await getSeverSession();
  const userId = user?.id;

  if (!userId) {
    throw new Error("User not authenticated");
  }

  const res = await fetch(`${BASE_URL}/add-equipments/${userId}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch equipment");
  }

  return res.json();
};


//_id diye equipment for details page 
export const getSingleEquipment = async (id: string) => {
  const res = await fetch(`${BASE_URL}/equipment/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch equipment");
  }

  return res.json();
};

//_id diye equipment update 
export const updateEquipment = async(equipmentId:string, formData:EquipmentData)=>{
  const res = await fetch(
        `${BASE_URL}/add-equipments/${equipmentId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );
  return res.json();
}


//_id diye equipment delete
export const deleteEquipment = async(equipmentId:string)=>{
  const res = await fetch(
        `${BASE_URL}/add-equipments/${equipmentId}`,
        {
          method: "DELETE",
         });
  return res.json();
}


