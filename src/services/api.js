import { API } from "../api/axios";

export const getData = async () => {
  const res = await API.get("/");
  return res.data;
};

export const createData = async (data) => {
  return await API.post("/", data);
};

export const updateData = async (id, data) => {
  return await API.put(`/${id}`, data);
};

export const deleteData = async (id) => {
  return await API.delete(`/${id}`);
};