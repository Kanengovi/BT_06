import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Typography, Image, Spin, Card } from 'antd';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <Spin style={{ marginTop: 50 }} />;

  if (!product) return <Typography.Text>Không tìm thấy sản phẩm.</Typography.Text>;

  return (
    <Card style={{ maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <Typography.Title level={3}>{product.title}</Typography.Title>
      <Image src={product.image} alt={product.title} width={200} style={{ marginBottom: 20 }} />
      <Typography.Paragraph><strong>Loại:</strong> {product.category}</Typography.Paragraph>
      <Typography.Paragraph><strong>Giá:</strong> ${product.price}</Typography.Paragraph>
      <Typography.Paragraph><strong>Mô tả:</strong> {product.description}</Typography.Paragraph>
    </Card>
  );
}

export default ProductDetail;
