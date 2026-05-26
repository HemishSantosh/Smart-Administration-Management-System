import axios from "axios";

const API_URL =
"http://localhost/sams-backend/api/getDashboardStats.php";

export const fetchDashboardStats =
async () => {

  try {

    const response =
      await axios.get(API_URL);

    return response.data;

  } catch (error) {

    console.log(error);

    return {};

  }

};