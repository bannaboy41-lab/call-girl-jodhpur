"use client";

import { useEffect, useState } from "react";

type Profile = {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  price: number;
};

export default function AdminDashboard() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("Jodhpur, Rajasthan");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("Dashboard ready");

  async function loadProfiles() {
    try {
      const response = await fetch("/api/profiles");

      if (response.status === 401) {
        window.location.href = "/admin";
        return;
      }

      const data = await response.json();
      if (response.ok) setProfiles(data.profiles || []);
    } catch {
      setMessage("Could not load profiles");
    }
  }

  useEffect(() => {
    loadProfiles();
  }, []);

  async function saveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const profile = {
      id: editingId || crypto.randomUUID(),
      name,
      location,
      description,
      image,
      price: Number(price || 0),
    };

    try {
      const response = await fetch("/api/profiles", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Save failed");
        return;
      }

      setMessage("Profile saved successfully");
      resetForm();
      loadProfiles();
    } catch {
      setMessage("Could not save profile");
    }
  }

  function editProfile(profile: Profile) {
    setEditingId(profile.id);
    setName(profile.name);
    setLocation(profile.location);
    setDescription(profile.description);
    setImage(profile.image);
    setPrice(String(profile.price || ""));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteProfile(id: string) {
    if (!confirm("Are you sure you want to delete this listing?")) return;

    const response = await fetch(
      `/api/profiles?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );

    if (response.ok) {
      setMessage("Listing deleted");
      loadProfiles();
    } else {
      setMessage("Delete failed");
    }
  }

  function resetForm() {
    setEditingId("");
    setName("");
    setLocation("Jodhpur, Rajasthan");
    setDescription("");
    setImage("");
    setPrice("");
  }

  return (
    <main className="admin-dashboard">
      <header className="dashboard-header">
        <h1>ROYAL <span>NIGHTS</span></h1>
        <a href="/">View Website ↗</a>
      </header>

      <section className="dashboard-content">
        <p className="gold-text">ADMINISTRATION</p>
        <h2>Dashboard</h2>
        <p className="dashboard-message">{message}</p>

        <form className="admin-form" onSubmit={saveProfile}>
          <h3>{editingId ? "Edit Listing" : "Add New Listing"}</h3>

          <label>Profile Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter listing name"
            required
          />

          <label>Location</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />

          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description"
            required
          />

          <label>Image URL</label>
          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Paste image URL"
          />

          <label>Price Per Night (₹)</label>
          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter room price"
          />

          <div className="dashboard-actions">
            <button type="submit" className="gold-btn">
              {editingId ? "Update Listing" : "Add Listing"}
            </button>

            {editingId && (
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        <h2 className="listing-heading">
          Your Listings ({profiles.length})
        </h2>

        <div className="admin-list">
          {profiles.map((profile) => (
            <article className="admin-list-card" key={profile.id}>
              {profile.image && (
                <img src={profile.image} alt={profile.name} />
              )}

              <div>
                <h3>{profile.name}</h3>
                <p>{profile.location}</p>
                <p>{profile.description}</p>
                <p>
                  **Price:** ₹{Number(profile.price || 0).toLocaleString("en-IN")} / night
                </p>

                <button onClick={() => editProfile(profile)}>Edit</button>
                <button onClick={() => deleteProfile(profile.id)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}