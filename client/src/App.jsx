import { useEffect, useState } from "react";
import TicketForm from "./components/TicketForm.jsx";
import TicketCard from "./components/TicketCard.jsx";
import { getTickets, createTicket, updateTicketStatus, deleteTicket } from "./api.js";

const statusFilters = ["All", "Open", "In Progress", "Resolved", "Closed"];
const priorityFilters = ["All", "Low", "Medium", "High"];

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [search, setSearch] = useState("");

  async function loadTickets() {
    setLoading(true);
    setError("");
    try {
      const data = await getTickets({
        status: statusFilter === "All" ? "" : statusFilter,
        priority: priorityFilter === "All" ? "" : priorityFilter,
        search: search.trim(),
      });
      setTickets(data);
    } catch (err) {
      setError("Could not load tickets. Check that the server is running.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadTickets();
  }, [statusFilter, priorityFilter]);

  async function handleSearchSubmit(e) {
    e.preventDefault();
    await loadTickets();
  }

  async function handleCreate(ticket) {
    const saved = await createTicket(ticket);
    setTickets([saved, ...tickets]);
  }

  async function handleStatus(id, status) {
    const updated = await updateTicketStatus(id, status);
    setTickets(tickets.map((t) => (t._id === id ? updated : t)));
  }

  async function handleDelete(id) {
    await deleteTicket(id);
    setTickets(tickets.filter((t) => t._id !== id));
  }

  const openCount = tickets.filter((t) => t.status === "Open").length;
  const inProgressCount = tickets.filter(
    (t) => t.status === "In Progress"
  ).length;
  const resolvedCount = tickets.filter((t) => t.status === "Resolved").length;

  return (
    <div className="min-h-screen bg-white text-neutral-800">
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-semibold">Support Ticket Board</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Raise a ticket, track it, and close it when it is done.
        </p>

        <div className="mt-6 flex gap-6 border border-neutral-300 px-4 py-3">
          <p>Total: {tickets.length}</p>
          <p>Open: {openCount}</p>
          <p>In Progress: {inProgressCount}</p>
          <p>Resolved: {resolvedCount}</p>
        </div>

        <TicketForm onCreate={handleCreate} />

        <form onSubmit={handleSearchSubmit} className="mt-8">
          <label className="block text-sm font-medium" htmlFor="search">
            Search by title
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id="search"
              className="w-full border border-neutral-300 px-3 py-2"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type a ticket title"
            />
            <button
              className="bg-blue-600 px-4 py-2 text-white"
              type="submit"
            >
              Search
            </button>
          </div>
        </form>

        <div className="mt-4">
          <p className="text-sm font-medium">Status</p>
          <div className="mt-1 flex flex-wrap gap-2">
            {statusFilters.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={
                  statusFilter === s
                    ? "border border-blue-600 px-3 py-1 text-blue-600"
                    : "border border-neutral-300 px-3 py-1"
                }
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium" htmlFor="priority">
            Priority
          </label>
          <select
            id="priority"
            className="mt-1 border border-neutral-300 bg-white px-3 py-2"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            {priorityFilters.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {loading && <p className="mt-8">Loading tickets...</p>}

        {!loading && error && <p className="mt-8">{error}</p>}

        {!loading && !error && tickets.length === 0 && (
          <p className="mt-8">No tickets match this filter.</p>
        )}

        {!loading && !error && tickets.length > 0 && (
          <div className="mt-6">
            {tickets.map((ticket) => (
              <TicketCard
                key={ticket._id}
                ticket={ticket}
                onStatus={handleStatus}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
