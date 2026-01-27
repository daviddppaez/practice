import React from 'react';
import '../styles/card.css'

export function Card(props) {
    return (
        <div className='myDiv'>
            <img
                className='myImgDiv'
                src={require(`../img/card-${props.img}.jpg`)}
                alt={`Imagen de ${props.name}`}
            />
            <div className='myText'>
                    <p className='myName'>{props.name} de {props.country}</p>
                    <p className='myJob'>{props.job} en {props.company}</p>
                    <p className='myTestimony'>{props.testimony}</p>
            </div>
        </div>
    )
}
