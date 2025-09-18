import React, { useState } from "react";
import { Card, Button } from "antd";
import { LikeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";

function UserCard({ user, onEdit, onDelete }) {
  const [liked, setLiked] = useState(false);
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card
      cover={
        <div style={{ display: "flex", justifyContent: "center", padding: "16px" }}>
          <img
            alt={user.username}
            src={avatarUrl}
            style={{ width: "120px", height: "120px", borderRadius: "50%" }}
          />
        </div>
      }
      actions={[
        <Button
          type="link"
          icon={<LikeOutlined />}
          style={{ color: liked ? "red" : "inherit" }}
          onClick={() => setLiked(!liked)}
        >
          {liked ? "Liked" : "Like"}
        </Button>,
        <Button type="link" icon={<EditOutlined />} onClick={onEdit}>
          Edit
        </Button>,
        <Button type="link" danger icon={<DeleteOutlined />} onClick={onDelete}>
          Delete
        </Button>
      ]}
    >
      <Card.Meta
        title={user.name}
        description={
          <>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Company:</strong> {user.company.name}</p>
          </>
        }
      />
    </Card>
  );
}

export default UserCard;
