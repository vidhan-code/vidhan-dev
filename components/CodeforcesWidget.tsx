"use client";

import { useEffect, useState } from "react";

interface CodeforcesUser {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
  contribution: number;
  avatar: string;
}

export default function CodeforcesWidget() {
  const [user, setUser] = useState<CodeforcesUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch(
          "https://codeforces.com/api/user.info?handles=vidhan-code"
        );

        if (!response.ok) {
          throw new Error("Unable to reach Codeforces.");
        }

        const data = await response.json();

        if (data.status !== "OK") {
          throw new Error(data.comment || "Codeforces API error.");
        }

        setUser(data.result[0]);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return <div className="cf-widget">Loading Codeforces profile...</div>;
  }

  if (error || !user) {
    return (
      <div className="cf-widget">
        <p>Codeforces profile unavailable.</p>
        <p className="cf-muted">{error}</p>
      </div>
    );
  }

  return (
    <div className="cf-widget">
      <div className="cf-header">
        <span className="cf-label">CODING PROFILE</span>
        <span className="cf-live">
          <span className="cf-dot" />
          LIVE
        </span>
      </div>

      <div className="cf-user">
        <img
          src={user.avatar}
          alt={`${user.handle}'s avatar`}
          className="cf-avatar"
        />

        <div>
          <h3>{user.handle}</h3>
          <p className="cf-rank">{user.rank ?? "Unrated"}</p>
        </div>
      </div>

      <div className="cf-rating">
        <span>Current Rating</span>
        <strong>{user.rating ?? "Unrated"}</strong>
      </div>

      <div className="cf-stats">
        <div>
          <span>MAX RATING</span>
          <strong>{user.maxRating ?? "—"}</strong>
        </div>

        <div>
          <span>MAX RANK</span>
          <strong>{user.maxRank ?? "—"}</strong>
        </div>

        <div>
          <span>CONTRIBUTION</span>
          <strong>{user.contribution}</strong>
        </div>
      </div>

      <a
        href={`https://codeforces.com/profile/${user.handle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="cf-link"
      >
        View Codeforces Profile ↗
      </a>
    </div>
  );
}