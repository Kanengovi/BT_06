import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button, Image } from 'antd';
import { Link } from 'react-router-dom';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data));
  }, []);

  const handleDelete = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const columns = [
    { title: 'Tên', dataIndex: 'title' },
    { title: 'Giá', dataIndex: 'price' },
    { title: 'Loại', dataIndex: 'category' },
    {
      title: 'Ảnh',
      dataIndex: 'image',
      render: img => <Image src={img} width={50} />
    },
    {
      title: 'Hành động',
      render: (_, record) => (
        <>
          <Link to={`/products/${record.id}`}><Button type="link">Chi tiết</Button></Link>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>Xóa</Button>
        </>
      )
    }
  ];

  return <Table dataSource={products} columns={columns} rowKey="id" />;
}

export default Products;
