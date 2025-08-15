import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { getHeroByID } from '../helpers/';
import { useMemo, useState } from 'react';

export const HeroPage = () => {

  const { heroId } = useParams();
  const navigate = useNavigate();

  //memorizamos la info del hero, llamamos a la funcion getHeroByID solo cuando heriId cambie
  const hero = useMemo(() => getHeroByID( heroId ), [heroId]);

  const onNavigateBack = () => {
    navigate(-1)
  }

    //return hero.publisher === 'Marvel Comics' ? <Navigate to='/marvel'/> : <Navigate to='/dc'/> 
    

  // si el usuario ingresa una URL que no conduce a ninguna pantalla, lo redirigimos a una que si existe
  if (!hero) {
    return <Navigate to='/marvel'/>
  }

  return (
    <div className='row mt-5'>
      <div className='col-4'>
        <img 
          src={ `/assets/heroes/${heroId}.jpg` } 
          alt={ hero.superhero }  
          className='img-thumbnail animate__animated animate__fadeInLeft' 
        />
      </div>

      <div className='col-8 animate__animated animate__fadeInRight'>
        <h3>{ hero.superhero }</h3>
        <ul className='list-group list-group-flush'>
          <li className='list-group-item'><b> Alter ego: </b>{ hero.alter_ego }</li>
          <li className='list-group-item'><b> Publisher: </b>{ hero.publisher }</li>
          <li className='list-group-item'><b> First Aperience: </b>{ hero.first_appearance }</li>
        </ul>

        <h5 className='mt-3'> Characters </h5>
        <p> {hero.characters} </p>

        <button className='btn btn-primary' onClick={onNavigateBack}> Back </button>
      </div>
    </div>
  )
}
