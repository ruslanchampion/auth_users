import React from "react";
import { Button, Layout, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "features/auth/model/AuthContext";

const { Header, Content } = Layout;
const { Title, Text } = Typography;

export const UsersPage: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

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
        <Button onClick={handleLogout}>Выход</Button>
      </Header>
      <Content style={{ padding: 24 }}>
        <Text type="secondary">
          Страница пользователей будет реализована на следующем этапе.
        </Text>
      </Content>
    </Layout>
  );
};

