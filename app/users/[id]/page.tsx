"use client";

import { useAppSelector } from "@/store/hooks";
import { useEffect, useState } from "react";

export default function UserDetail({ params }: { params: { id: string } }) {
  const userFromStore = useAppSelector((state) =>
    state.users.data.find((u) => u.id === Number(params.id))
  );

  const [user, setUser] = useState(userFromStore);

  useEffect(() => {
    if (!userFromStore) {
      fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`)
        .then((res) => res.json())
        .then(setUser);
    }
  }, [params.id, userFromStore]);

  if (!user) return <p>Cargando usuario...</p>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Empresa: {user.company.name}</p>
    </div>
  );
}
