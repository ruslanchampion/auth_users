import React from "react";
import { Modal, Form, Input } from "antd";
import { useCreateUserMutation } from "entities/user/api/userApi";
import { UserCreatePayload } from "entities/user/model/types";

type UserCreateModalProps = {
  open: boolean;
  onClose: () => void;
};

type FormValues = UserCreatePayload;

export const UserCreateModal: React.FC<UserCreateModalProps> = ({
  open,
  onClose
}) => {
  const [form] = Form.useForm<FormValues>();
  const {
    mutateAsync,
    isLoading
  } = useCreateUserMutation();

  const handleCancel = () => {
    if (isLoading) return;
    form.resetFields();
    onClose();
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await mutateAsync(values);
      form.resetFields();
      onClose();
    } catch {
      // ошибки валидации уже отображены формой
    }
  };

  return (
    <Modal
      title="Создание пользователя"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Создать"
      cancelText="Отмена"
      confirmLoading={isLoading}
      maskClosable={!isLoading && open}
      closable={!isLoading}
      okButtonProps={{ disabled: isLoading }}
      cancelButtonProps={{ disabled: isLoading }}
    >
      <Form<FormValues> form={form} layout="vertical">
        <Form.Item
          label="Имя"
          name="name"
          rules={[
            { required: true, message: "Введите имя" }
          ]}
        >
          <Input placeholder="Имя пользователя" />
        </Form.Item>

        <Form.Item
          label="Avatar URL"
          name="avatar"
          rules={[
            { required: true, message: "Введите ссылку на аватар" },
            {
              type: "url",
              message: "Некорректная ссылка"
            }
          ]}
        >
          <Input placeholder="https://example.com/avatar.png" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Введите email" },
            { type: "email", message: "Некорректный email" }
          ]}
        >
          <Input placeholder="user@example.com" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

