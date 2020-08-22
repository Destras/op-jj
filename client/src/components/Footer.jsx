import React from 'react'
import '../assets/components/Footer.scss'

const Footer = (props) => {
    const {type} = props
    console.log(type)
    return (
        <footer className={`footer ${type}` }>{/* esto es para q cambie al color azul cuando este en home */}
            <div className='footer__ul'>
                <ul className='footer__ul-ul'>
                    <li>About OP.GG</li>
                    <li>Historial de Logo</li>  
                    <li>Política de privacidad</li>  
                    <li>Ayuda</li>  
                    <li>Negocios</li>  
                    <li>Advertise</li>  
                    <li>Sugerencias</li>
                    <li>Download Overwolf</li>  
                </ul>
            </div>
            <div className='footer__info'>
                © 2012-2020 OP.GG. OP.GG isn’t endorsed by Riot Games and doesn’t reflect the views or opinions of Riot Games or anyone officially involved in producing or managing League of Legends. League of Legends and Riot Games are trademarks or registered trademarks of Riot Games, Inc. League of Legends © Riot Games, Inc.
            </div>
        </footer>
    )
}

export default Footer