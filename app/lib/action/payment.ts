
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export type PaymentBookingData = {
  userId: string;
  userName:string;
  userEmail: string;
  equipmentId: string;
  startDate: string;
  endDate: string;
  quantity: number;
  contactNumber: string;
  deliveryAddress: string;
  notes: string;
  ownerName:string;
  ownerEmail:string;
};

export async function paymentBook(payload: PaymentBookingData) {
  try {
    const response = await fetch(
      `${BASE_URL}/create-checkout-session`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Payment failed",
      };
    }

    return data;
  } catch (error) {
    console.error("Payment failed:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}



//owner id diye payment data base theke data ber kora api 
export const getOwnerRentals = async (ownerId: string) => {
  const response = await fetch(
    `${BASE_URL}/myequipmentrentals/${ownerId}`
  );

  const data = await response.json();
  return data;
}
