import { useState } from "react";

export default function TicketForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Other");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    if (title.trim().length < 3) {
      setError("Title must be at least 3 characters long.");
      return;
    }

    if (!description.trim()) {
      setError("Description is required.");
      return;
    }

    setSaving(true);
    try {
      await onCreate({ title, description, priority, category });
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setCategory("Other");
    } catch (err) {
      setError(err.message || "Could not create the ticket.");
    }
    setSaving(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 border border-neutral-300 px-4 py-4"
    >
      <h2 className="text-lg font-medium">New ticket</h2>

      <label className="mt-4 block text-sm font-medium" htmlFor="title">
        Title
      </label>
      <input
        id="title"
        className="mt-1 w-full border border-neutral-300 px-3 py-2"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What is the problem?"
      />

      <label className="mt-4 block text-sm font-medium" htmlFor="description">
        Description
      </label>
      <textarea
        id="description"
        className="mt-1 w-full border border-neutral-300 px-3 py-2"
        rows="3"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Write what happened, in a few lines."
      />

      <div className="mt-4 flex gap-4">
        <div>
          <label className="block text-sm font-medium" htmlFor="priority">
            Priority
          </label>
          <select
            id="priority"
            className="mt-1 border border-neutral-300 bg-white px-3 py-2"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            className="mt-1 border border-neutral-300 bg-white px-3 py-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Billing">Billing</option>
            <option value="Login">Login</option>
            <option value="Payment">Payment</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Website">Website</option>
            <option value="Account">Account</option>
            <option value="Delivery">Delivery</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-neutral-800">{error}</p>}

      <button
        className="mt-4 bg-blue-600 px-4 py-2 text-white"
        type="submit"
        disabled={saving}
      >
        {saving ? "Creating..." : "Create ticket"}
      </button>
    </form>
  );
}
