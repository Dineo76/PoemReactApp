import React from 'react';
import { Container } from 'react-bootstrap';
import { Provider } from 'react-redux';
import store from './redux/store';
import 'bootstrap/dist/css/bootstrap.min.css';
import PoetryForm from './components/PoetryForm';
import PoetryDisplay from './components/PoetryDisplay';

function App() {
  return (
    <Provider store={store}>
      <Container className="py-5">
        <h1 className="text-center mb-5 text-primary">Poetry Finder</h1>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <PoetryForm />
                <PoetryDisplay />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Provider>
  );
}

export default App;
