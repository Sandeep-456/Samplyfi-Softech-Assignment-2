import React from "react";
import { Row, Col } from "antd";
import UserCard from "./UserCard";

const UserList = ({ users, handleDeleteUser, handleUpdateUser }) => {
  return (
    <Row gutter={[16, 16]}>
      {users.map((user) => (
        <Col xs={24} sm={12} md={8} key={user.id}>
          <UserCard
            user={user}
            handleDeleteUser={handleDeleteUser}
            handleUpdateUser={handleUpdateUser}
          />
        </Col>
      ))}
    </Row>
  );
};

export default UserList;
