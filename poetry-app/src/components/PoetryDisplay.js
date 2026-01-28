import React from 'react';
import { Card, Spinner, Alert, Badge, Container, Row, Col, Button } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { FaBook, FaUser, FaTags, FaQuoteLeft, FaHeart } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const PoetryDisplay = () => {
  const { poem, loading, error, loadingRandom } = useSelector((state) => state.poetry);

  if (loading || loadingRandom) {
    return (
      <Container className="my-5 py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <Spinner animation="border" role="status" variant="primary" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </Spinner>
            <p className="mt-3 text-muted">Searching through the archives...</p>
          </Col>
        </Row>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="my-4">
        <Row className="justify-content-center">
          <Col md={8}>
            <Alert variant="danger" className="shadow-sm">
              <Alert.Heading>Oops! Something went wrong</Alert.Heading>
              <p className="mb-0">{error}</p>
            </Alert>
          </Col>
        </Row>
      </Container>
    );
  }

  if (!poem) {
    return (
      <Container className="my-5 py-5 text-center">
        <div className="py-4">
          <FaBook size={64} className="text-muted mb-4" style={{ opacity: 0.5 }} />
          <h4 className="text-muted mb-3">No Poem Selected</h4>
          <p className="text-muted mb-4">
            Search for a poem by title or click "Random Poem" to discover something beautiful!
          </p>
        </div>
      </Container>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="mt-4 border-0 shadow-sm overflow-hidden">
          <Card.Body className="p-0">
            <div className="bg-light p-4 border-bottom">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h2 className="h4 mb-2">{poem.title}</h2>
                  <p className="text-muted mb-0 d-flex align-items-center">
                    <FaUser className="me-2" />
                    {poem.author}
                  </p>
                </div>
                <Button variant="outline-primary" size="sm" className="rounded-pill">
                  <FaHeart className="me-1" /> Save
                </Button>
              </div>
            </div>
            
            <div className="p-4">
              <div className="poem-content mb-4 position-relative">
                <FaQuoteLeft className="text-muted mb-3" style={{ opacity: 0.3, fontSize: '2rem' }} />
                <div className="ps-4">
                  {poem.lines && poem.lines.map((line, index) => (
                    <p key={index} className={`mb-2 ${!line ? 'mb-3' : ''}`}>
                      {line || <br />}
                    </p>
                  ))}
                </div>
              </div>
              
              {poem.tags && poem.tags.length > 0 && (
                <div className="mt-4 pt-3 border-top">
                  <h6 className="d-flex align-items-center text-muted mb-3">
                    <FaTags className="me-2" />
                    Tags
                  </h6>
                  <div className="d-flex flex-wrap gap-2">
                    {poem.tags.map((tag, index) => (
                      <Badge key={index} bg="light" text="dark" className="border px-3 py-2">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mt-4 pt-3 border-top d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  {poem.linecount} lines • {new Date().toLocaleDateString()}
                </small>
                <div>
                  <Button variant="link" size="sm" className="text-muted">
                    <FaBook className="me-1" /> Save to Collection
                  </Button>
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

export default PoetryDisplay;
