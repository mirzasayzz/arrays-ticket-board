import { useState } from "react";

export default function TicketCard({ ticket, onStatus, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");

  async function changeStatus(status) {
    setError("");
    try {
      await onStatus(ticket._id, status);
    } catch (err) {
      setError(err.message || "Could not change the status.");
    }
  }

  async function removeTicket() {
    setError("");
    try {
      await onDelete(ticket._id);
    } catch (err) {
      setError(err.message || "Could not delete the ticket.");
    }
  }

  return (
    <div className="mb-4 border border-neutral-300 px-4 py-4">
      <h3 className="text-base font-medium">{ticket.title}</h3>
      <p className="mt-1 text-sm text-neutral-600">{ticket.description}</p>
      <p className="mt-3 text-sm">
        Priority: {ticket.priority} | Category: {ticket.category} | Status:{" "}
        {ticket.status}
      </p>
      <p className="mt-1 text-sm text-neutral-600">
        {new Date(ticket.createdAt).toLocaleDateString("en-IN")}
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {ticket.status === "Open" && (
          <button
            className="border border-blue-600 px-3 py-1 text-blue-600"
            type="button"
            onClick={() => changeStatus("In Progress")}
          >
            Start
          </button>
        )}
        {ticket.status === "In Progress" && (
          <button
            className="border border-blue-600 px-3 py-1 text-blue-600"
            type="button"
            onClick={() => changeStatus("Resolved")}
          >
            Resolve
          </button>
        )}
        {ticket.status === "Resolved" && (
          <>
            <button
              className="border border-blue-600 px-3 py-1 text-blue-600"
              type="button"
              onClick={() => changeStatus("Closed")}
            >
              Close
            </button>
            <button
              className="border border-neutral-300 px-3 py-1"
              type="button"
              onClick={() => changeStatus("Open")}
            >
              Reopen
            </button>
          </>
        )}
        {ticket.status === "Closed" && (
          <button
            className="border border-neutral-300 px-3 py-1"
            type="button"
            onClick={() => changeStatus("Open")}
          >
            Reopen
          </button>
        )}
        {!confirmDelete && (
          <button
            className="border border-neutral-300 px-3 py-1"
            type="button"
            onClick={() => setConfirmDelete(true)}
          >
            Delete
          </button>
        )}
        {confirmDelete && (
          <>
            <span className="px-1 py-1 text-sm">Delete this ticket?</span>
            <button
              className="bg-blue-600 px-3 py-1 text-white"
              type="button"
              onClick={removeTicket}
            >
              Yes, delete
            </button>
            <button
              className="border border-neutral-300 px-3 py-1"
              type="button"
              onClick={() => setConfirmDelete(false)}
            >
              Cancel
            </button>
          </>
        )}
      </div>

      {error && <p className="mt-2 text-sm">{error}</p>}
    </div>
  );
}
