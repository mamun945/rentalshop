
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const getAllEquipmentsSix = async () => {
  const res = await fetch(`${BASE_URL}/equipments-six`, {
    cache: 'no-store',
  });

  return res.json();
};


//recent added equpment s
export const getRecentEquipments = async () => {
  const res = await fetch(`${BASE_URL}/recent-equipments`, {
    cache: 'no-store',
  });

  return res.json();
};