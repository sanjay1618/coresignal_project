import dotenv from 'dotenv';

//Load environment variables from the .env file
dotenv.config();

export const envVariables = {
    CORESIGNAL_API_TOKEN: process.env.CORESIGNAL_API_TOKEN,
    CORESIGNAL_BASE_URL: process.env.CORESIGNAL_BASE_URL
}

