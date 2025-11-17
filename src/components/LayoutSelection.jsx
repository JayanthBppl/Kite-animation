import { Card, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import kite1 from "../assets/kites/kite-1.png";
import kite2 from "../assets/kites/kite-2.png";

const layouts = [
  { id: 1, name: "Layout 1", img: kite1 },
  { id: 2, name: "Layout 2", img: kite2 },
];

function LayoutSelection() {
  const navigate = useNavigate();
  const { setLayout } = useContext(AppContext);

  const handleSelect = (layout) => {
    setLayout(layout);         // store selected layout in context
    navigate("/camera");        // go to camera capture
  };

  return (
    <div className="text-center container mt-4">
      <h2 className="mb-4">Choose Your Kite Layout</h2>
      <Row className="g-4 justify-content-center">
        {layouts.map((layout) => (
          <Col md={4} sm={6} xs={12} key={layout.id}>
            <Card className="shadow-sm h-100 hover-card">
              <Card.Img
                variant="top"
                src={layout.img}
                style={{ maxHeight: "200px", objectFit: "contain" }}
              />
              <Card.Body>
                <Card.Title>{layout.name}</Card.Title>
                <Button
                  variant="success"
                  className="w-100"
                  onClick={() => handleSelect(layout)}
                >
                  Select
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default LayoutSelection;
