import { ENDPOINTS } from "./constants/endpoints.js";
import { client } from "./config/client.js";

//Function to search employee profiles based on filters

async function searchEmployeeProfiles(filters) {
    try {
        const response = await client.post(ENDPOINTS.SEARCH_PROFILES, filters);
        return response.data;
    }
    catch (error) {
        console.error("Error searching employee profiles:", error);
        throw error;
    }
}

const filters = {
    "full_name": "Sanjay Vuppugandla",
    "countries": ["United States"],
}


searchEmployeeProfiles(filters)
     .then(profiles => {
        console.log("Search Results:", profiles);
    })
    .catch(error => {
        console.error("Error:", error);
    });




async function previewSearchEmployeeProfiles(filters) {
    try {
        const response = await client.post(ENDPOINTS.PREVIEW_SEARCH_PROFILES, filters);
        return response.data;
    }
    catch (error) {
        console.error("Error previewing search employee profiles:", error);
        throw error;
    }
}

previewSearchEmployeeProfiles(filters)
    .then(preview => {
        console.log("Preview Search Results:", preview);
    })
    .catch(error => {
        console.error("Error:", error);
    }); 

