import React from 'react';
import { Form, Input, Button, Typography, message } from 'antd';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const onFinish = ({ username, password }) => {
    if (username === 'admin' && password === 'admin123') {
      const user = { username };
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/dashboard');
    } else {
      message.error('Sai thông tin đăng nhập!');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '100px auto' }}>
      <Typography.Title level={2}>Đăng nhập</Typography.Title>
      <Form onFinish={onFinish}>
        <Form.Item name="username" rules={[{ required: true, message: 'Vui lòng nhập username' }]}>
          <Input placeholder="Username" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}>
          <Input.Password placeholder="Password" />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Đăng nhập</Button>
      </Form>
    </div>
  );
}

export default Login;
