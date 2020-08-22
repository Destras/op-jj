import React from 'react'
import { Switch, Route, BrowserRouter } from 'react-router-dom'

import Layout from '../components/layout'
import Home from '../containers/home'
import Listado from '../containers/listado'

import '../assets/app.scss'

const App = () => (
    <BrowserRouter>
        <Switch>
            <Route exact path="/" component={Home} />
            <Layout>
                <Route path="/listado" component={Listado} />
            </Layout>
        </Switch>
    </BrowserRouter>
);

export default App;
