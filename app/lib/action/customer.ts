const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

//userId diye favorite gula niye asa api
export const getFavorites = async (userId:string) => {
  const res = await fetch(`${BASE_URL}/favorites/${userId}`);

  if (!res.ok) {
    throw new Error("Failed to fetch favorites");
  }

  return res.json();
};

//favorit database modde insert korar api 
export const addFavorite = async (id:string, userId:string) => {
  const res = await fetch(`${BASE_URL}/favorite/${id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId }),
  });

  return res.json();
};


//favorit _id diye favorit database theke delete kora api
export const deleteFavorite = async (favoriteId: string) => {
  const res = await fetch(`${BASE_URL}/favorites/${favoriteId}`, {
    method: "DELETE",
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Failed to delete favorite");
  }

  return result;
};



//payment data base theke userId diye data ber kora api
//je user gula equiment vara jonno tk diyece
export async function getMyRentals(userId: string) {
  try {
    const response = await fetch(`${BASE_URL}/rentals/${userId}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch rentals");
    }

    return await response.json();
  } catch (error) {
    console.error("Get My Rentals Error:", error);
    return [];
  }
}