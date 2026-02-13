import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const getByIdUrl = (id) =>
  `https://web.ics.purdue.edu/~zong6/profile-app/fetch-data-with-id.php?id=${id}`;

export default function ProfileDetailPage() {
  const { id } = useParams();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(getByIdUrl(id));
        if (!res.ok) throw new Error("Failed to fetch profile");

        const data = await res.json();
        const p = Array.isArray(data) ? data[0] : data;

        if (!ignore) setProfile(p ?? null);
      } catch (e) {
        if (!ignore) setError("Could not load profile details.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!profile) return <p>Profile not found.</p>;

  const name = profile?.name ?? "Unknown";
  const title = profile?.title ?? "";
  const email = profile?.email ?? "";
  const bio = profile?.bio ?? "";
  const image =
    profile?.image ?? profile?.image_url ?? profile?.photo ?? profile?.img ?? "";

  return (
    <section className="profileDetail">
      <h2 className="profileDetail__name">{name}</h2>

      <div className="profileDetail__grid">
        {image ? (
          <img className="profileDetail__img" src={image} alt={name} />
        ) : (
          <div className="profileDetail__img profileDetail__img--empty">No image</div>
        )}

        <div className="profileDetail__info">
          {title && (
            <p>
              <strong>Title:</strong> {title}
            </p>
          )}
          {email && (
            <p>
              <strong>Email:</strong> {email}
            </p>
          )}
          {bio && (
            <p>
              <strong>Bio:</strong> {bio}
            </p>
          )}
          <p>
            <strong>ID:</strong> {id}
          </p>
        </div>
      </div>
    </section>
  );
}