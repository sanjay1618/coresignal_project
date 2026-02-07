import axios from "axios";
import { envVariables } from "./load_env_variables.js";

export const client = axios.create({
    baseURL: envVariables.CORESIGNAL_BASE_URL,
    headers : {
        'Authorization': `Bearer ${envVariables.CORESIGNAL_API_TOKEN}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
})

