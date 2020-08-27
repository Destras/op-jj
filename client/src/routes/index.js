import React from 'react'
import { Switch, Route, BrowserRouter } from 'react-router-dom'

import Layout from '../components/layout'
import Home from '../containers/home'
import Listado from '../containers/listado'
import Summoner from '../containers/summoner.jsx'
import Multi from '../containers/multi.jsx'


import '../assets/app.scss'

const App = () => (
    <BrowserRouter>
        <Switch>
            <Route exact path="/" component={Home} />
            <Layout>
                <Route exact path="/listado" component={Listado} />
                <Route path="/summoner" component={Summoner} />
                <Route path="/multi" component={Multi} />

            </Layout>
        </Switch>
    </BrowserRouter>
);

export default App;
