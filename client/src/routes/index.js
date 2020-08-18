import React from 'react'
import { Switch, Route, BrowserRouter } from 'react-router-dom'

import Home from '../containers/home'
import Listado from '../containers/listado'

import '../assets/app.scss'

const App = () => (
    <BrowserRouter>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/listado" component={Listado} />
        </Switch>
    </BrowserRouter>
  );
  
  export default App;
  