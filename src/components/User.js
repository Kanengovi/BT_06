import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button } from 'antd';
import { Link } from 'react-router-dom';

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data));
  }, []);

  const handleDelete = (id) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Phone', dataIndex: 'phone' },
    { title: 'Website', dataIndex: 'website' },
    {
      title: 'Hành động',
      render: (_, record) => (
        <>
          <Link to={`/users/${record.id}`}><Button type="link">Chi tiết</Button></Link>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>Xóa</Button>
        </>
      )
    }
  ];

  return <Table dataSource={users} columns={columns} rowKey="id" />;
}

export default Users;
