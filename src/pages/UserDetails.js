import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Avatar, Button, Row, Col, Alert } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

const UserDetails = ({ users }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((user) => user.id === parseInt(id));

  if (!user) {
    return <Alert message="User not found" type="warning" />;
  }

  const avatarUrl = `https://api.dicebear.com/9.x/lorelei/svg?seed=${user.username}`;

  return (
    <div style={{ padding: 24 }}>
      <Row justify="center">
        <Col xs={24} sm={20} md={16} lg={12}>
          <Card style={{ background: "#f2f7ff" }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={8} style={{ textAlign: "center" }}>
                <Avatar src={avatarUrl} size={150} />
              </Col>
              <Col xs={24} sm={16}>
                <h2>{user.name}</h2>
                <p>
                  <strong>UserName: </strong>
                  {user.username}
                </p>
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
                <p>
                  <strong>Phone:</strong> {user.phone}
                </p>
                <p>
                  <strong>Company: </strong>
                  {user.company.name}
                </p>
                <p>
                  <strong>Address:</strong> {user.address.city}
                </p>
                <p>
                  Website:{" "}
                  <strong>
                    <a href={user.website}>{user.website}</a>
                  </strong>
                </p>
              </Col>
            </Row>
            <Row justify="end" style={{ marginTop: 24 }}>
              <Button
                type="primary"
                icon={<ArrowLeftOutlined />}
                onClick={() => navigate(-1)}
                style={{ marginRight: 10 }}
              >
                Back
              </Button>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default UserDetails;
