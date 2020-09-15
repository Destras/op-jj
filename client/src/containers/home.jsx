import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
// import Buscador from '../components/Buscador' // aca me conviene no llamar un componente asi peudo compartir el estado'
import foto from '../assets/static/fizz.png'
import favOn from '../assets/static/fav-on.png'
import favOff from '../assets/static/fav-off.png'
import deletea2 from '../assets/static/delete.png'

import '../assets/components/Home.scss'
import '../assets/components/buscador.scss' // lso assets del input



const Home = () => {
    // const data = JSON.stringify([{ name: 'juan', fav: true }, { name: 'marcelo', fav: false }, { name: 'pedro', fav: true }, { name: 'pablo', fav: false }])
    // localStorage.setItem('recientes', data)
    // const data2 = JSON.stringify([{ name: 'juan', fav: true }, { name: 'pedro', fav: true }])
    // localStorage.setItem('historial', data2)
    // localStorage.clear()
    const [recientes, setRecientes] = useState([])
    const [historial, setHistorial] = useState([])
    const [mirando, setMirando] = useState(true)
    const [input, setInput] = useState('juan')
    const handleFocus = () => {
        document.getElementById('historial').style.visibility = 'visible'
        document.getElementById('input').classList.add('sacarBordesRadius') // le saco el radius border de abajo que queda feo
    }
    useEffect(() => {
        document.title = `OP.JJ`

        // agregar la data al recientes
        const recientesStorage = JSON.parse(localStorage.getItem('recientes'))
        const historialStorage = JSON.parse(localStorage.getItem('historial'))
        if (recientesStorage !== null && recientesStorage !== undefined) {
            setRecientes(recientesStorage)
        }
        if (historialStorage !== null && historialStorage !== undefined) {
            setHistorial(historialStorage)
        }
        document.body.addEventListener("click", (event) => {
            if (event.target.id === 'home' || event.target.id === 'logo' || event.target.id === 'fotoLogo') {
                document.getElementById('historial').style.visibility = 'hidden'
                document.getElementById('input').classList.remove('sacarBordesRadius') // le agrego el border radius
            }
        })
    }, [])
    const handleFavoritos = (quien) => {
        const devolver = recientes.map((item) => {
            if (item.name !== quien) return item
            if (item.fav === true) return { name: quien, fav: false }
            return { name: quien, fav: true }
        })
        localStorage.setItem('recientes', JSON.stringify(devolver))
        setRecientes(devolver)
        const devolver2 = historial.filter((item) => {
            if (item.name !== quien) return true
            return false
        })
        if (historial.find((item) => { return item.name === quien })) {
            setHistorial(devolver2)
            localStorage.setItem('historial', JSON.stringify(devolver2))
        } else {
            setHistorial([...historial, { name: quien, fav: true }])
            localStorage.setItem('historial', JSON.stringify([...historial, { name: quien, fav: true }]))
        }
    }
    const handleSacar = (quien) => {
        const devolver = recientes.filter((item) => {
            if (item.name !== quien) return true
            return false
        })
        localStorage.setItem('recientes', JSON.stringify(devolver))
        setRecientes(devolver)
    }

    const handleSacarFavoritos = (quien) => {
        const devolver1 = recientes.map((item) => {
            if (item.name !== quien) return item
            if (item.fav === true) return { name: quien, fav: false }
            return { name: quien, fav: true }
        })
        localStorage.setItem('recientes', JSON.stringify(devolver1))
        setRecientes(devolver1)

        const devolver = historial.filter((item) => {
            if (item.name !== quien) return true
            return false
        })
        localStorage.setItem('historial', JSON.stringify(devolver))
        setHistorial(devolver)
    }

    const handleClick = (tipo) => {
        setMirando(tipo) //form--active
        const reciente1 = document.getElementById('recientesClick').classList
        const historial2 = document.getElementById('historialClick').classList
        if (tipo === true) {
            reciente1.remove('form--active')
            historial2.add('form--active')
        } else {
            reciente1.add('form--active')
            historial2.remove('form--active')
        }

    }
    const handleFormClick = () => {
        event.preventDefault()
        // hago que el que busque lo mando a recientes
        const ir = input.split(',').map((item) => item.trim()).join('')
        if (recientes.find((item) => {
            return item.name.trim() === ir
        }) === undefined) {
            localStorage.setItem('recientes', JSON.stringify([...recientes, { name: ir, fav: false }]))
        }
    }
    const handleChange = (event) => {
        setInput(event.target.value)
    }

    return (
        <div >
            <Header></Header>
            <div id='home' className='home'>
                <div id='logo' className='home__logoContainer'>
                    <img id='fotoLogo' src={foto} alt="logo de op.jj" />
                </div>
                <form className='form__summonerName'>
                    <section className='buscador__container'>
                        <input
                            onFocus={handleFocus}
                            onChange={handleChange}
                            autoComplete='off'
                            type="text"
                            id='input'
                            name='input'
                            className='input__basic input__home'
                            placeholder='Nombre1, Nombre2, ...'
                        />
                    </section>
                    <button
                        id='form__button'
                        onClick={handleFormClick}
                        className='input__homeButton'>
                        <Link to={location => {
                            const ir = input.split(',').map((item) => item.trim())
                            // por q puedo mandar una funcion q retorna un string a donde quiero ir
                            // pongo + entre las palabras sacando las , y los espacios y me queda dodne buscar
                            if (ir.length > 1) {
                                //ir.join().split(' ').join('%20') por que el endpoint si tiene espacio lleva el %20 en la url de llol
                                return `/multi?sort=${ir.join().split(' ').join('%20')}`
                            } else {
                                return `/summoner?sort=${ir}`
                            }
                        }} >
                            .JJ
                            </Link>
                    </button>
                    <div id='historial' className='form__fav'>
                        <div className='form__history'>
                            <div id='recientesClick' onClick={() => { handleClick(true) }}>
                                Búsqueda Reciente
                            </div>
                            <div id='historialClick' onClick={() => { handleClick(false) }} className='form--active'>
                                Favoritos
                            </div>
                        </div>
                        <div>
                            {mirando ? <div className='fav__text'>
                                {recientes.map((item) => {
                                    const favi = item.fav ? favOn : favOff
                                    return (
                                        <div key={item.name}>
                                            <Link to={{
                                                pathname: "/summoner",
                                                search: `?sort=${item.name}`,
                                            }} key={item.name}>
                                                <p>{item.name}</p>
                                            </Link>
                                            <img onClick={() => { handleFavoritos(item.name) }} src={favi} alt="fav" />
                                            <img onClick={() => { handleSacar(item.name) }} src={deletea2} alt="sacar" />
                                        </div>
                                    )
                                })}
                            </div>
                                : <div className='fav__text'>
                                    {historial.map((item) => {
                                        const favi = item.fav ? favOn : favOff
                                        return (
                                            <div key={item.name}>
                                                <Link to={{
                                                    pathname: "/summoner",
                                                    search: `?sort=${item.name}`,
                                                }} key={item.name}>
                                                    <p>{item.name}</p>
                                                </Link>
                                                <img onClick={() => { handleSacarFavoritos(item.name) }} src={deletea2} alt="sacar" />
                                            </div>
                                        )
                                    })}
                                </div>}
                        </div>
                    </div>
                </form>
            </div>
            <Footer type={'footer__home'}></Footer>
        </div>
    )
}

export default Home