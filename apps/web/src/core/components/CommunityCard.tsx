import { Link } from "react-router-dom";
import type { Community } from "../communities";

interface CommunityCardProps {
  community: Community;
}

export default function CommunityCard({
  community,
}: CommunityCardProps) {
  return (
    <article className="community-card">
      <h2>{community.name}</h2>
      <p>{community.description}</p>
      <p>Location: {community.location}</p>
      <p>Category: {community.category}</p>
      <p>Members: {community.members}</p>

      <Link to={`/communities/${community.id}`}>
        View Community
      </Link>
    </article>
  );
}
