import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import UserList from "./components/UserList";
import UserDetails from "./pages/UserDetails";
import { Layout, Spin, Alert } from "antd";
import "./App.css";

const { Header, Content } = Layout;

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Network response not ok");
        const data = await res.json();
        if (!cancelled) setUsers(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchUsers();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDeleteUser = (userId) => {
    setUsers(users.filter((user) => user.id !== userId));
  };

  const handleUpdateUser = (updatedUser) => {
    setUsers(
      users.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  return (
    <Layout>
      <Header>
        <Navbar />
      </Header>
      <Content style={{ padding: "0 50px", marginTop: 64 }}>
        <div style={{ background: "#fff", padding: 24, minHeight: "100vh" }}>
          {loading ? (
            <div style={{ textAlign: "center" }}>
              <Spin size="large" />
            </div>
          ) : error ? (
            <Alert message={`Error: ${error}`} type="error" />
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <UserList
                    users={users}
                    handleDeleteUser={handleDeleteUser}
                    handleUpdateUser={handleUpdateUser}
                  />
                }
              />
              <Route
                path="/user/:id"
                element={<UserDetails users={users} handleUpdateUser={handleUpdateUser} />}
              />
            </Routes>
          )}
        </div>
      </Content>
    </Layout>
  );
}

export default App;
