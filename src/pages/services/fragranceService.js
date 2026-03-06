const API_URL = "http://localhost:3000/fragrances";

export const getFragrances = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Failed to fetch fragrances");
    return await response.json();
  } catch (error) {
    console.error("Error getting fragrances:", error);
    throw error;
  }
};

export const postFragrance = async (fragrance) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fragrance),
    });
    if (!response.ok) throw new Error("Failed to create fragrance");
    return await response.json();
  } catch (error) {
    console.error("Error creating fragrance:", error);
    throw error;
  }
};

export const putFragrance = async (id, fragrance) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fragrance),
    });
    if (!response.ok) throw new Error("Failed to update fragrance");
    return await response.json();
  } catch (error) {
    console.error("Error updating fragrance:", error);
    throw error;
  }
};

export const deleteFragrance = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete fragrance");
    return await response.json();
  } catch (error) {
    console.error("Error deleting fragrance:", error);
    throw error;
  }
};
