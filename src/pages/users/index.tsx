import React, { useMemo, useState } from "react";
import {
  Avatar,
  Button,
  Layout,
  Space,
  Table,
  Typography,
  Tag,
  Alert,
  Spin
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { useAuth } from "features/auth/model/AuthContext";
import { useUsersQuery } from "entities/user/api/userApi";
import { User } from "entities/user/model/types";
import { UserCreateModal } from "features/user-create-modal/ui/UserCreateModal";
import { UserEditModal } from "features/user-edit-modal/ui/UserEditModal";

const { Header, Content } = Layout;
const { Title, Text } = Typography;

export const UsersPage: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const {
    data,
    isLoading,
    isError,
    error
  } = useUsersQuery();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handleRowClick = (user: User) => {
    setEditingUser(user);
  };

  const columns: ColumnsType<User> = useMemo(
    () => [
      {
        title: "Пользователь",
        dataIndex: "name",
        key: "name",
        render: (_value, record) => (
          <Space
            size="middle"
            style={{ cursor: "pointer" }}
            onClick={() => handleRowClick(record)}
          >
            <Avatar src={record.avatar} alt={record.name}>
              {record.name?.[0]?.toUpperCase()}
            </Avatar>
            <div>
              <div>{record.name}</div>
              {record.email && (
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {record.email}
                </Text>
              )}
            </div>
          </Space>
        )
      },
      {
        title: "Зарегистрирован",
        dataIndex: "createdAt",
        key: "createdAt",
        render: (value: string) =>
          dayjs(value).isValid()
            ? dayjs(value).format("DD.MM.YYYY")
            : "-"
      },
      {
        title: "ID",
        dataIndex: "id",
        key: "id",
        render: (value: string) => <Tag>{value}</Tag>
      }
    ],
    []
  );

  const users = data ?? [];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#001529"
        }}
      >
        <Title level={4} style={{ color: "#fff", margin: 0 }}>
          Пользователи
        </Title>
        <Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsCreateOpen(true)}
          >
            Создать пользователя
          </Button>
          <Button onClick={handleLogout}>Выход</Button>
        </Space>
      </Header>
      <Content style={{ padding: 24 }}>
        {isError && (
          <Alert
            type="error"
            showIcon
            style={{ marginBottom: 16 }}
            message={
              error instanceof Error
                ? error.message
                : "Не удалось загрузить список пользователей"
            }
          />
        )}

        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: 48
            }}
          >
            <Spin size="large" />
          </div>
        ) : (
          <Table<User>
            rowKey="id"
            columns={columns}
            dataSource={users}
            pagination={{ pageSize: 10 }}
          />
        )}
      </Content>

      <UserCreateModal
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />

      <UserEditModal
        open={Boolean(editingUser)}
        user={editingUser}
        onClose={() => setEditingUser(null)}
      />
    </Layout>
  );
};

