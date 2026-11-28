const baseUrl = import.meta.env.VITE_API_URL || "/api";

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Request failed.");
  }
  return data;
}

export async function getTickets(filters) {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.priority) params.set("priority", filters.priority);
  if (filters.search) params.set("search", filters.search);
  const query = params.toString();
  const res = await fetch(baseUrl + "/tickets" + (query ? "?" + query : ""));
  return handleResponse(res);
}

export async function createTicket(ticket) {
  const res = await fetch(baseUrl + "/tickets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(ticket),
  });
  return handleResponse(res);
}

export async function updateTicketStatus(id, status) {
  const res = await fetch(baseUrl + "/tickets/" + id + "/status", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return handleResponse(res);
}

export async function deleteTicket(id) {
  const res = await fetch(baseUrl + "/tickets/" + id, {
    method: "DELETE",
  });
  return handleResponse(res);
}
