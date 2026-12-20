import { Link, useParams } from "react-router-dom";
import { communities } from "../communities";

export default function CommunityPage() {
  const { id } = useParams<{ id: string }>();

  const community = communities.find((item) => item.id === id);

  if (!community) {
    return (
      <main>
        <h1>Community Not Found</h1>
        <Link to="/communities">Back to Communities</Link>
      </main>
    );
  }

  return (
    <main>
      <Link to="/communities">← Back to Communities</Link>

      <h1>{community.name}</h1>
      <p>{community.description}</p>
      <p>Location: {community.location}</p>
      <p>Category: {community.category}</p>
      <p>Members: {community.members}</p>
    </main>
  );
}
