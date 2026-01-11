"use client";

import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setNameFilter, setCompanyFilter } from "@/store/filtersSlice";
import { useEffect } from "react";
import { fetchUsers } from "@/store/usersSlice";

export default function UsersPage() {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((state) => state.users);
  const filters = useAppSelector((state) => state.filters);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const filteredUsers = data.filter((user) => {
    const byName = user.name.toLowerCase().includes(filters.name.toLowerCase());
    const byCompany = filters.company
      ? user.company.name === filters.company
      : true;

    return byName && byCompany;
  });

  const companies = [...new Set(data.map((u) => u.company.name))];

  return (
    <div>
      <h1>Usuarios</h1>

      <input
        placeholder="Filtrar por nombre"
        value={filters.name}
        onChange={(e) => dispatch(setNameFilter(e.target.value))}
      />

      <select
        value={filters.company}
        onChange={(e) => dispatch(setCompanyFilter(e.target.value))}
      >
        <option value="">Todas las empresas</option>
        {companies.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {loading && <p>Cargando...</p>}

      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            <Link href={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
