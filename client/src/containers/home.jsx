import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
// import Buscador from '../components/Buscador' // aca me conviene no llamar un componente asi peudo compartir el estado
import foto from '../assets/static/fizz.png'
import '../assets/components/Home.scss'
import '../assets/components/buscador.scss' // lso assets del input


const Home = () => {
    return (
        <div >
            <Header></Header>
            <div className='home'>
                <div className='home__logoContainer'>
                    <img src={foto} alt="logo de op.jj" />

                </div>
                <form className='form__summonerName'>
                    <section className='buscador__container'>
                        <input
                            type="text"
                            id='input'
                            className='input__basic input__home'
                            placeholder='Nombre1, Nombre2, ...'
                        />
                    </section>
                    <button className='input__homeButton'>.JJ</button>
                </form>
                <div>
                    ad
                </div>

            </div>
            <Footer type={'footer__home'}></Footer>
        </div>
    )
}

export default Home