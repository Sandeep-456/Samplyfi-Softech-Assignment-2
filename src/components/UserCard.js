import React, { useState } from "react";
import { Card, Avatar, Button, Modal, Form } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import EditUserForm from "./EditUserForm";

const { Meta } = Card;

const UserCard = ({ user, handleDeleteUser, handleUpdateUser }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const showModal = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsModalVisible(true);
  };

  const handleOk = (e) => {
    e.stopPropagation();
    e.preventDefault();
    form
      .validateFields()
      .then((values) => {
        handleUpdateUser({ ...user, ...values });
        setIsModalVisible(false);
      })
      .catch((info) => {
        console.log("Validate Failed:", info);
      });
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsModalVisible(false);
  };

  const onDelete = (e) => {
    e.stopPropagation();
    e.preventDefault();
    handleDeleteUser(user.id);
  };

  const avatarUrl = `https://api.dicebear.com/9.x/lorelei/svg?seed=${user.username}`;

  return (
    <>
      <Link to={`/user/${user.id}`}>
        <Card
          hoverable
          style={{ width: "80%", margin: "auto", backgroundColor: "#f0f2f5" }}
          cover={
            <Avatar
              src={avatarUrl}
              size={100}
              style={{ margin: "auto", marginTop: 20 }}
            />
          }
          actions={[
            <Button type="link" icon={<EditOutlined />} onClick={showModal}>
              Edit
            </Button>,
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
              onClick={onDelete}
            >
              Delete
            </Button>,
          ]}
        >
          <Meta
            title={user.name}
            description={user.email}
            style={{ textAlign: "center" }}
          />
        </Card>
      </Link>
      <Modal
        title="Edit User"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <EditUserForm form={form} user={user} />
      </Modal>
    </>
  );
};

export default UserCard;
