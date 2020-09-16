import React from 'react'
import { Link } from 'react-router-dom'
import '../assets/components/Header.scss'
const Header = () => {
    //https://opgg-gnb.akamaized.net/static/images/icons/img-navi-lol-white.svg el svg del lol
    // primero 40 y el segudno 48
    return (
        <header>
            <section className='header__juegos'>
                <div className='juegos'>
                    <div className='titleContainer'>
                        <Link to='/'>
                            <p>OP.JJ</p>
                        </Link>
                    </div>
                    <nav>
                        <ul className='juegos__ul'>
                            <li className='header__game--active'>
                                <Link to='/'>
                                    <img src="https://opgg-gnb.akamaized.net/static/images/icons/img-navi-lol-white.svg" alt="lol"/>
                                    <span>League of Legends</span>
                                </Link>
                            </li>
                            <li>
                                <Link to='/'>
                                    <img src="https://opgg-gnb.akamaized.net/static/images/icons/img-navi-pubg-gray.svg" alt="lol"/>
                                    <span>PUBG</span>
                                </Link>
                            </li>
                            <li>
                                <Link to='/'>
                                    <img src="https://opgg-gnb.akamaized.net/static/images/icons/img-navi-overwatch-gray.svg" alt="lol"/>
                                    <span>OVERWATCH</span>
                                </Link>
                            </li>
                            <li>
                                <a href='https://media.tegna-media.com/assets/WBNS/images/7e8d69fb-854b-4ca5-afd6-46979034ccdb/7e8d69fb-854b-4ca5-afd6-46979034ccdb_750x422.jpg'>
                                    <img src="https://opgg-gnb.akamaized.net/static/images/icons/img-navi-fortnite-gray.svg" alt="lol"/>
                                    <span>FORTNITE</span>
                                </a>
                            </li>
                            <li>
                                <Link to='/'>
                                    <img src="https://opgg-gnb.akamaized.net/static/images/icons/img-navi-r-6-gray.svg" alt="lol"/>
                                    <span>RainbowSix Siege</span>
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div className='lenguaje'>

                </div>
            </section>
            <section className='header__unJuego'>
                <ul>
                    <li className='menu__item active'>
                        <Link to='/'>
                            Stay Home
                        </Link>
                    </li>
                    <li className='menu__item'>
                        <Link to='/'>
                            Análisis de Campeones
                        </Link>
                    </li>
                    <li className='menu__item'>
                        <Link to='/'>
                            Estadísticas
                        </Link>
                    </li>
                    <li className='menu__item'>
                        <Link to='/'>
                            Ránking
                        </Link>
                    </li>
                    <li className='menu__item'>
                        <Link to='/'>
                            Partidas Pro
                        </Link>
                    </li>
                    <li className='menu__item'>
                        <Link to='/'>
                            Búsqueda Multiple
                        </Link>
                    </li>
                    <li className='menu__item'>
                        <Link to='/'>
                            Extensiones
                        </Link>
                    </li>
                </ul>
            </section>
        </header>
    )
}

export default Header