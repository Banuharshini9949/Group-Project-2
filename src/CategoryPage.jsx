import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useLocation } from "react-router-dom";

function CategoryPage({ addToCart, addToWishlist }) {
  const location = useLocation();
  const { categoryName } = location.state;

  // Filter products based on category
  const allProducts = [
    { id: 1, name: "Fit and Flare Dress", price: 500, img: "...", category: "Clothing" },
    { id: 2, name: "Women high Heels", price: 1000, img: "...", category: "FootWear" },
    { id: 3, name: "Textured Handheld Handbag", price: 1500, img: "...", category: "Accessories" },
    { id: 4, name: "Gold Plated Finger Ring", price: 2000, img: "...", category: "Accessories" },
    { id: 5, name: "Colorful Indian Bangles", price: 2000, img: "...", category: "Accessories" },
    { id: 6, name: "Women Analogue Watch", price: 2000, img: "...", category: "Accessories" },
    { id: 7, name: "Women Straight Fir Highraise jeans", price: 2000, img: "...", category: "Clothing" },
    { id: 8, name: "Black Co-ord Glorify Dress", price: 2000, img: "...", category: "Clothing" },
    // Add more with proper category
  ];

  const products = allProducts.filter(p => p.category === categoryName);

  return (
    <Container className="my-5">
      <h2 className="text-center fw-bold mb-4">🛍 {categoryName}</h2>
      <Row>
        {products.map((p) => (
          <Col key={p.id} md={3} sm={6} className="mb-4">
            <Card className="shadow-sm border-0 h-100 rounded-4 product-card">
              <Card.Img
                src={p.img}
                style={{ height: "280px", objectFit: "cover", borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-semibold">{p.name}</Card.Title>
                <Card.Text className="text-danger fw-bold fs-5">
                  ₹{p.price}
                </Card.Text>
                <div className="mt-auto">
                  <Button variant="dark" className="w-100 mb-2" onClick={() => addToCart(p)}>
                    🛒 Add to Cart
                  </Button>
                  <Button variant="outline-danger" className="w-100" onClick={() => addToWishlist(p)}>
                    ❤️ Wishlist
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default CategoryPage;
