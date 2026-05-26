import axios from "axios";

const API_URL =
"http://localhost/sams-backend/api/getEmployees.php";

export const fetchEmployees =
async () => {

  try {

    const response =
      await axios.get(API_URL);

    console.log(
      "EMPLOYEE API:",
      response.data
    );

    return response.data;

  } catch (error) {

    console.log(
      "API ERROR:",
      error
    );

    return [];

  }

};
