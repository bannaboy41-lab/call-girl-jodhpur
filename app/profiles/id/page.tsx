
import { notFound } from "next/navigation";

const profiles = [
  {
    id: "1",
    name: "Sample Profile One",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900",
    description:
      "A sample hospitality directory listing. Add verified information with the person's permission.",
  },
  {
    id: "2",
    name: "Sample Profile Two",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
    description:
      "A sample hospitality directory listing. Add verified information with the person's permission.",
  },
  {
    id: "3",
    name: "Sample Profile Three",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900",
    description:
      "A sample hospitality directory listing. Add verified information with the person's permission.",
  },
];

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = profiles.find((item) => item.id === id);

  if (!profile) notFound();

  return (
    <main className="single-profile">
      <a href="/" className="back-link">
        ← Back to Home
      </a>

      <div className="single-profile-card">
        <img src={profile.image} alt={profile.name} />

        <div className="single-profile-info">
          <span className="gold-text">
            ROYAL NIGHTS DIRECTORY
          </span>

          <h1>{profile.name}</h1>

          <p className="profile-location">
            📍 {profile.location}
          </p>

          <p>{profile.description}</p>

          <a href="/#contact" className="gold-btn">
            General Enquiry
          </a>
        </div>
      </div>
    </main>
  );
}
