import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom' 

const CharacterByHero = ({ alter_ego, characters }) => {
  if( alter_ego === characters ) return ((<p> {characters} </p>));
}

export const HeroCard = ({id, superhero, publisher, alter_ego, first_appearance, characters}) => {

    const heroImgURL = `/assets/heroes/${id}.jpg`
    const navigate = useNavigate();

    const handleToHeroCard = () => {
      navigate(`/hero/${id}`)
    }

  return (
    <div className='col animate__animated animate__fadeIn'>
      <div className="card">
        <div className="row no-glutters">

          <div className="col-4">
            <img src={heroImgURL} alt={id} className='card-img' onClick={handleToHeroCard}/>
          </div>

          <div className='col-8'>
            <div className='card-body'>
              <h5 className='card-title'> {superhero} </h5>
              <p className='card-text'> {alter_ego} </p>

              <CharacterByHero alter_ego={ alter_ego } characters={ characters }/>

              <p className='card-text'>
                <small className='text-muted'> { first_appearance } </small>
              </p>

              <Link to={`/hero/${id}`} > Mas... </Link>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
