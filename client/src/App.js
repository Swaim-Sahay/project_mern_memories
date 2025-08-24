import React from 'react';
import { Container } from '@material-ui/core';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';

import Home from './components/Home/Home';
import Navbar from './components/Navbar/Navbar';
import Auth from './components/Auth/Auth';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';

const App = () => {
  // Safe localStorage access
  const getUser = () => {
    try {
      if (typeof window !== 'undefined' && localStorage.getItem('profile')) {
        return JSON.parse(localStorage.getItem('profile'));
      }
    } catch (error) {
      console.error('Error parsing user profile:', error);
    }
    return null;
  };

  const user = getUser();

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Container maxWidth="lg">
          <Navbar />
          <Switch>
            <Route path="/" exact component={() => <Redirect to="/posts" />} />
            <Route path="/posts" exact component={Home} />
            <Route path="/auth" exact component={() => (!user ? <Auth /> : <Redirect to="/posts" />)} />
          </Switch>
        </Container>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
