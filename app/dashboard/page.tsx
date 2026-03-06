"use client";

import { useAuth } from "@/app/hooks/useAuth";

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (!user) return <p>Not authorized</p>;

  return <h1>Welcome {user.email}</h1>;
}