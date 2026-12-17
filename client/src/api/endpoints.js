// import api from "./client";
//
// export const createUser = (data) =>
//   api.post("/users", data).then((r) => r.data);
// export const listUsers = () => api.get("/users").then((r) => r.data);
// export const getUser = (id) => api.get(`/users/${id}`).then((r) => r.data);
//
// export const listGroups = () => api.get("/groups").then((r) => r.data);
// export const createGroup = (data) =>
//   api.post("/groups", data).then((r) => r.data);
// export const getGroup = (id) => api.get(`/groups/${id}`).then((r) => r.data);
// export const addMember = (groupId, userId) =>
//   api.post(`/groups/${groupId}/members`, { userId }).then((r) => r.data);
// export const getBalances = (groupId) =>
//   api.get(`/groups/${groupId}/balances`).then((r) => r.data);
// export const getSuggestedSettlements = (groupId, method = "greedy") =>
//   api
//     .get(`/groups/${groupId}/settlements/suggested`, { params: { method } })
//     .then((r) => r.data);
// export const generateSettlements = (groupId) =>
//   api.post(`/groups/${groupId}/settlements/generate`).then((r) => r.data);
// export const getSettlements = (groupId) =>
//   api.get(`/groups/${groupId}/settlements`).then((r) => r.data);
// export const markSettled = (settlementId) =>
//   api.put(`/settlements/${settlementId}/settle`).then((r) => r.data);
//
// export const createExpense = (data) =>
//   api.post("/expenses", data).then((r) => r.data);
// export const getExpensesForGroup = (groupId) =>
//   api.get(`/expenses/group/${groupId}`).then((r) => r.data);

import api from "./client";

export const createUser = (data) =>
  api.post("/users", data).then((r) => r.data);
export const listUsers = () => api.get("/users").then((r) => r.data);
export const getUser = (id) => api.get(`/users/${id}`).then((r) => r.data);

export const listGroups = () => api.get("/groups").then((r) => r.data);
export const createGroup = (data) =>
  api.post("/groups", data).then((r) => r.data);
export const getGroup = (id) => api.get(`/groups/${id}`).then((r) => r.data);
export const addMember = (groupId, userId) =>
  api.post(`/groups/${groupId}/members`, { userId }).then((r) => r.data);
export const getBalances = (groupId) =>
  api.get(`/groups/${groupId}/balances`).then((r) => r.data);
export const getSuggestedSettlements = (groupId, method = "greedy") =>
  api
    .get(`/groups/${groupId}/settlements/suggested`, { params: { method } })
    .then((r) => r.data);
export const generateSettlements = (groupId) =>
  api.post(`/groups/${groupId}/settlements/generate`).then((r) => r.data);
export const getSettlements = (groupId) =>
  api.get(`/groups/${groupId}/settlements`).then((r) => r.data);
export const markSettled = (settlementId) =>
  api.put(`/settlements/${settlementId}/settle`).then((r) => r.data);

export const createExpense = (data) =>
  api.post("/expenses", data).then((r) => r.data);
export const getExpensesForGroup = (groupId) =>
  api.get(`/expenses/group/${groupId}`).then((r) => r.data);
