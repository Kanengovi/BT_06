import React from 'react';
import { Typography, Button } from 'antd';
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <Typography.Title>Dashboard</Typography.Title>
      <Button type="primary" style={{ marginRight: 10 }}><Link to="/users">Quản lý Users</Link></Button>
      <Button type="primary"><Link to="/products">Quản lý Products</Link></Button>
    </div>
  );
}

export default Dashboard;
