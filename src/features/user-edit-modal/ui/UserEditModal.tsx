import React, { useEffect } from "react";
import { Modal, Form, Input } from "antd";
import { useUpdateUserMutation } from "entities/user/api/userApi";
import { User } from "entities/user/model/types";

type UserEditModalProps = {
  open: boolean;
  user: User | null;
  onClose: () => void;
};

type FormValues = {
  id: string;
  name: string;
  avatar: string;
  email?: string;
};

export const UserEditModal: React.FC<UserEditModalProps> = ({
  open,
  user,
  onClose
}) => {
  const [form] = Form.useForm<FormValues>();
  const {
    mutateAsync,
    isLoading
  } = useUpdateUserMutation();

  useEffect(() => {
    if (open && user) {
      form.setFieldsValue({
        id: user.id,
        name: user.name,
        avatar: user.avatar,
        email: user.email
      });
    } else {
      form.resetFields();
    }
  }, [open, user, form]);

  const handleCancel = () => {
    if (isLoading) return;
    form.resetFields();
    onClose();
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await mutateAsync({
        id: values.id,
        name: values.name,
        avatar: values.avatar,
        email: values.email,
        createdAt: user?.createdAt ?? new Date().toISOString()
      });
      form.resetFields();
      onClose();
    } catch {
      // ошибки валидации уже отображены формой
    }
  };

  return (
    <Modal
      title="Редактирование пользователя"
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Сохранить"
      cancelText="Отмена"
      confirmLoading={isLoading}
      maskClosable={!isLoading && open}
      closable={!isLoading}
      okButtonProps={{ disabled: isLoading }}
      cancelButtonProps={{ disabled: isLoading }}
    >
      <Form<FormValues> form={form} layout="vertical">
        <Form.Item
          label="ID"
          name="id"
          rules={[
            { required: true, message: "ID обязателен" }
          ]}
        >
          <Input disabled />
        </Form.Item>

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

