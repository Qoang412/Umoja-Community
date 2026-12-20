import { useState } from "react";
import CommunityCard from "../components/CommunityCard";
import { communities } from "../communities";

export default function CommunitiesPage() {
  const [search, setSearch] = useState("");

  const filteredCommunities = communities.filter((community) => {
    const term = search.toLowerCase();

    return (
      community.name.toLowerCase().includes(term) ||
      community.description.toLowerCase().includes(term) ||
      community.category.toLowerCase().includes(term) ||
      community.location.toLowerCase().includes(term)
    );
  });

  return (
    <main className="communities-page">
      <h1>Communities Directory</h1>
      <p>Discover communities and connect with people.</p>

      <form onSubmit={(event) => event.preventDefault()}>
        <input
          type="search"
          placeholder="Search communities..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search communities"
        />
        <button type="submit">Search</button>
      </form>

      <section className="communities-list">
        {filteredCommunities.length > 0 ? (
          filteredCommunities.map((community) => (
            <CommunityCard
              key={community.id}
              community={community}
            />
          ))
        ) : (
          <p>No communities found.</p>
        )}
      </section>
    </main>
  );
}
