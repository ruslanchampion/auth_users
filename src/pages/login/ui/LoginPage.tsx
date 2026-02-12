import React, { useEffect } from "react";
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  Typography
} from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useLocation } from "react-router-dom";
import { login, LoginPayload } from "features/auth/api/authApi";
import { useAuth } from "features/auth/model/AuthContext";

const { Title, Text } = Typography;

type LoginFormValues = {
  username: string;
  password: string;
};

export const LoginPage: React.FC = () => {
  const { isAuthenticated, login: setAuthToken } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    mutate,
    isLoading,
    isError,
    error,
    reset
  } = useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: (data) => {
      setAuthToken(data.token);

      const redirectTo =
        (location.state as { from?: Location } | null)?.from?.pathname ??
        "/users";

      navigate(redirectTo, { replace: true });
    }
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/users", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleFinish = (values: LoginFormValues) => {
    reset();
    mutate({
      username: values.username.trim(),
      password: values.password
    });
  };

  const hasErrorMessage = isError && error instanceof Error;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #f5f7fa 0%, #e4ecf7 50%, #f5f7fa 100%)",
        padding: 16
      }}
    >
      <Card
        style={{ maxWidth: 400, width: "100%" }}
        bordered={false}
      >
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Title level={3} style={{ marginBottom: 4 }}>
            Вход в систему
          </Title>
          <Text type="secondary">Используйте логин admin и пароль admin</Text>
        </div>

        {hasErrorMessage && (
          <Alert
            type="error"
            showIcon
            style={{ marginBottom: 16 }}
            message={error.message}
          />
        )}

        <Form<LoginFormValues>
          name="login"
          layout="vertical"
          onFinish={handleFinish}
          requiredMark={false}
        >
          <Form.Item
            label="Логин"
            name="username"
            rules={[
              { required: true, message: "Введите логин" }
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="admin"
              disabled={isLoading}
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[
              { required: true, message: "Введите пароль" }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="admin"
              disabled={isLoading}
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={isLoading}
              disabled={isLoading}
            >
              Войти
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

