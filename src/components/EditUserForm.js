import React from "react";
import { Form, Input } from "antd";

const EditUserForm = ({ form, user }) => {
  return (
    <Form form={form} layout="vertical" initialValues={user}>
      <Form.Item
        name="name"
        label="Name"
        rules={[{ required: true, message: "Please input the name!" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="email"
        label="Email"
        rules={[{ required: true, message: "Please input the email!" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="phone"
        label="Phone"
        rules={[{ required: true, message: "Please input the phone!" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name={["company", "name"]}
        label="Company"
        rules={[{ required: true, message: "Please input the company!" }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name={["address", "city"]}
        label="Address"
        rules={[{ required: true, message: "Please input the address!" }]}
      >
        <Input />
      </Form.Item>
    </Form>
  );
};

export default EditUserForm;
