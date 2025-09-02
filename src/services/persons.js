import axios from "axios";

const baseUrl = "http://localhost:3001/api/persons";

const getAllPersons = async () => {
  const response = await axios.get(baseUrl);
  console.log(response.data);
  return response.data;
};

const createPerson = async (newPerson) => {
  const response = await axios.post(baseUrl, newPerson);
  return response.data;
};

const updatePerson = (id, updatedPerson) => {
  return axios
    .put(`${baseUrl}/${id}`, updatedPerson)
    .then((response) => response.data);
};

const deletePerson = (id) => {
  return axios.delete(`${baseUrl}/${id}`).then((response) => response.data);
};

export default { getAllPersons, createPerson, updatePerson, deletePerson };
