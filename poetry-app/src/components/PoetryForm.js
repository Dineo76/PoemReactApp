import React, { useEffect } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { Button, Form as BootstrapForm, Spinner, Alert, InputGroup, Container, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPoemByTitle, fetchRandomPoem } from '../redux/actions/poetryActions';
import { FaSearch, FaRandom, FaBookOpen } from 'react-icons/fa';

const validationSchema = Yup.object({
  title: Yup.string()
    .required('Title is required')
    .min(2, 'Title must be at least 2 characters'),
});

const PoetryForm = () => {
  const dispatch = useDispatch();
  const { loading, loadingRandom, error } = useSelector((state) => state.poetry);

  // Fetch a random poem when component mounts
  useEffect(() => {
    dispatch(fetchRandomPoem());
  }, [dispatch]);

  return (
    <Container className="py-4">
      <Row className="justify-content-center mb-4">
        <Col lg={8} className="text-center">
          <FaBookOpen size={48} className="text-primary mb-3" />
          <h2 className="mb-2">Discover Beautiful Poetry</h2>
          <p className="text-muted">Search by title or explore random poems</p>
        </Col>
      </Row>
      
      <Row className="justify-content-center">
        <Col lg={8}>
          <Formik
            initialValues={{ title: '' }}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting }) => {
              dispatch(fetchPoemByTitle(values.title));
              setSubmitting(false);
            }}
          >
            {({ isSubmitting, handleSubmit, errors, touched }) => (
              <Form onSubmit={handleSubmit} className="mb-4">
                <div className="mb-4">
                  <InputGroup className="shadow-sm">
                    <InputGroup.Text className="bg-white border-end-0">
                      <FaSearch className="text-muted" />
                    </InputGroup.Text>
                    <Field
                      as={BootstrapForm.Control}
                      type="text"
                      name="title"
                      placeholder="Search for a poem by title..."
                      className={`border-start-0 ${errors.title && touched.title ? 'is-invalid' : ''}`}
                      aria-label="Search for a poem by title"
                    />
                    <Button 
                      variant="primary" 
                      type="submit" 
                      disabled={isSubmitting || loading}
                      className="px-4"
                    >
                      {loading ? 'Searching...' : 'Search'}
                    </Button>
                  </InputGroup>
                  {errors.title && touched.title && (
                    <div className="invalid-feedback d-block mt-2">
                      {errors.title}
                    </div>
                  )}
                </div>

                <div className="d-flex flex-wrap justify-content-center gap-3">
                  <Button
                    variant="primary"
                    type="submit"
                    disabled={isSubmitting || loading}
                    className="px-4 py-2"
                  >
                    {loading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Searching...
                      </>
                    ) : (
                      <>
                        <FaSearch className="me-2" />
                        Search Poem
                      </>
                    )}
                  </Button>

                  <div className="d-none d-md-flex align-items-center text-muted">
                    or
                  </div>

                  <Button
                    variant="outline-primary"
                    type="button"
                    onClick={() => dispatch(fetchRandomPoem())}
                    disabled={loadingRandom}
                    className="px-4 py-2"
                  >
                    {loadingRandom ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Finding...
                      </>
                    ) : (
                      <>
                        <FaRandom className="me-2" />
                        Random Poem
                      </>
                    )}
                  </Button>
                </div>

                {error && (
                  <Alert 
                    variant="danger" 
                    className="mt-4"
                    dismissible
                    onClose={() => dispatch({ type: 'CLEAR_ERROR' })}
                  >
                    <Alert.Heading>Oops! Something went wrong</Alert.Heading>
                    <p className="mb-0">{error}</p>
                  </Alert>
                )}
              </Form>
            )}
          </Formik>
        </Col>
      </Row>
    </Container>
  );
};

export default PoetryForm;
