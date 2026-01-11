"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useAppSelector } from "@/store/hooks";

export default function UserDetail() {
  const params = useParams();
  const id = Number(params.id);

  const userFromStore = useAppSelector((state) =>
    state.users.data.find((u) => u.id === id)
  );

  const [user, setUser] = useState(userFromStore);

  useEffect(() => {
    if (!userFromStore) {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then((res) => res.json())
        .then(setUser);
    }
  }, [id, userFromStore]);

  if (!user) return <p>Cargando usuario...</p>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Empresa: {user.company.name}</p>
    </div>
  );
}
