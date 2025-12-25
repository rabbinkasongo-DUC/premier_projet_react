import React from 'react';
// Importation des composants nécessaires de react-bootstrap
import { Navbar, Container, Nav, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    // Utilisation d'un Fragment React (<> et </>)
    <>
      <div className="App">
        {/* 1. Barre de navigation */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">Mon Projet React</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Accueil</Nav.Link>
              <Nav.Link href="#features">Services</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* 2. En-tête (Header) */}
        <header className="bg-light py-5 mb-4 border-bottom">
          <Container>
            <h1 className="fw-light">Bienvenue sur mon premier projet</h1>
            <p className="lead">Découverte de React et React-Bootstrap</p>
          </Container>
        </header>

        {/* 3. Les 3 Cartes */}
        <Container>
          <Row>
            {[1, 2, 3].map((num) => (
              <Col key={num} md={4} className="mb-4">
                <Card>
                  <Card.Body>
                    <Card.Title>Carte n°{num}</Card.Title>
                    <Card.Text>
                      Ceci est le contenu de la carte numéro {num} utilisant les composants React-Bootstrap.
                    </Card.Text>
                    <Card.Link href="#">En savoir plus</Card.Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
