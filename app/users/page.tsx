"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchUsers } from "@/store/usersSlice";
import { setNameFilter, setCompanyFilter } from "@/store/filtersSlice";
import UserCard from "@/components/UserCard";
import styles from "./users.module.css";

export default function UsersPage() {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((state) => state.users);
  const filters = useAppSelector((state) => state.filters);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const companies = [...new Set(data.map((u) => u.company.name))];

  const filteredUsers = data.filter((user) => {
    const byName = user.name.toLowerCase().includes(filters.name.toLowerCase());
    const byCompany = filters.company
      ? user.company.name === filters.company
      : true;

    return byName && byCompany;
  });

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Usuarios</h2>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Filtrar por nombre"
          value={filters.name}
          onChange={(e) => dispatch(setNameFilter(e.target.value))}
          className={styles.input}
        />

        <select
          value={filters.company}
          onChange={(e) => dispatch(setCompanyFilter(e.target.value))}
          className={styles.select}
        >
          <option value="">Todas las empresas</option>
          {companies.map((company) => (
            <option key={company} value={company}>
              {company}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Cargando usuarios...</p>}

      <div className={styles.grid}>
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}
