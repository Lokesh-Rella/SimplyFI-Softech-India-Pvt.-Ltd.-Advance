import React, { useState, useEffect } from "react";
import axios from "axios";
import { Row, Col, Spin, Modal, Form, Input } from "antd";
import UserCard from "./UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleUpdateUser = (values) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u))
    );
    setEditingUser(null);
  };

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <Row gutter={[16, 16]}>
        {users.map((user) => (
          <Col xs={24} sm={12} md={8} key={user.id}>
            <UserCard
              user={user}
              onEdit={() => setEditingUser(user)}
              onDelete={() => handleDeleteUser(user.id)}
            />
          </Col>
        ))}
      </Row>

      <Modal
        title="Edit User"
        open={!!editingUser}
        onCancel={() => setEditingUser(null)}
        footer={null}
      >
        {editingUser && (
          <Form
            initialValues={editingUser}
            onFinish={handleUpdateUser}
            layout="vertical"
          >
            <Form.Item name="name" label="Name">
              <Input />
            </Form.Item>
            <Form.Item name="email" label="Email">
              <Input />
            </Form.Item>
            <Form.Item name="phone" label="Phone">
              <Input />
            </Form.Item>
            <Form.Item>
              <button type="submit" className="ant-btn ant-btn-primary">
                Save
              </button>
            </Form.Item>
          </Form>
        )}
      </Modal>
    </div>
  );
}

export default App;
