
import { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);

  function search(e) {
    e.preventDefault();

    fetch(`https://api.github.com/users/${query}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("User not found");
        }
        return res.json();
      })
      .then((data) => {
        setUser(data);

        fetch(`https://api.github.com/users/${data.login}/repos`)
          .then((res) => res.json())
          .then((repoData) => {
            setRepos(repoData.slice(0, 6));
          });
      })
      .catch((error) => {
        alert(error.message);
        setUser(null);
        setRepos([]);
      });
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">
        Find GitHub User
      </h1>

      <form onSubmit={search}>
        <input
          type="text"
          placeholder="Enter username"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2"
        />

        <button className="bg-white text-white p-2">
          Search
        </button>
      </form>

      {user && (
        <div className="mt-5">
          <img
            src={user.avatar_url}
            className="w-24 rounded-full"
          />

          <h2>{user.name || user.login}</h2>
          <p>@{user.login}</p>
          <p>{user.bio}</p>

          <p>Followers: {user.followers}</p>
          <p>Following: {user.following}</p>
          <p>Repositories: {user.public_repos}</p>

          <h2 className="font-bold mt-5">
            Repositories
          </h2>

          {repos.map((repo) => (
            <div key={repo.id}>
              <a href={repo.html_url} target="_blank">
                {repo.name}
              </a>
              <p>{repo.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
