
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL


export const userUpdate = async (userId: string, userName: string, userImage: string) => {
  const res = await fetch(
    `${BASE_URL}/users/${userId}/profile`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName,
        userImage
      }),
    }
  );
  return res.json();
}