import { getAuthToken } from "./get-token";
import { getStrapiURL } from "@/lib/utils";


const query = "populate=*";

export async function getUserMeLoader() {
  const baseUrl = getStrapiURL();

  const url = baseUrl + "/api/users/me?" + query;
  

  const authToken = await getAuthToken();
  if (!authToken) return { ok: false, data: null, error: null };

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      cache: "no-cache",
    });
    const data = await response.json();
    if (data.error) return { ok: false, data: null, error: data.error };
    return { ok: true, data: data, error: null };
  } catch (error) {
    console.log(error);
    return { ok: false, data: null, error: error };
  }
}
