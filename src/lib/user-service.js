
export async function getUser() {

    //This will change to have code the gets an ID from a storage when they log in
    const userID = "AC001";

    const searchQuery = `id=${userID}`;

    const result = await fetch(`/api/users?${searchQuery}`);

    //if result does not have an OK status then return an empty array
    if (!result.ok) { return [] }

    //parse the JSON from the result into a JS array of Product objects - wait for parsing to complete then return
    const dataFromAPI = await result.json();

    return dataFromAPI.data || dataFromAPI;
}