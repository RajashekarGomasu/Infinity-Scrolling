"use client";

import { useEffect, useState } from "react";

export default function InfiniteScroll() {
  const [facts, setFacts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const limit = 10;

  async function fetchFacts() {
    setLoading(true);

    try {
      const res = await fetch(
        `https://catfact.ninja/facts?page=${page}&limit=${limit}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch data");
      }

      const data = await res.json();

      setFacts((prev) => [...prev, ...data.data]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchFacts();
  }, [page]);

  useEffect(() => {
    function handleScroll() {
      if (
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 100 &&
        !loading
      ) {
        setPage((prev) => prev + 1);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <div style={{ padding: "20px", minHeight: "150vh" }}>
      <h1>Cat Facts Infinite Scroll</h1>
      <h2>Current Page: {page}</h2>

      {facts.map((fact, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "12px",
            borderRadius: "8px",
          }}
        >
          {fact.fact}
        </div>
      ))}

      {loading && <p>Loading...</p>}
    </div>
  );
}