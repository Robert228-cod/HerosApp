import React, { useState } from 'react'
import { HeroCard } from '../components/HeroCard'
import { useForm } from '../../hooks/useFrom'
import { useLocation, useNavigate } from 'react-router-dom'
import queryString from 'query-string'
import { getHeroByName } from '../helpers/getHeroByName'


export const SearchPage = () => {

  const navigate = useNavigate();
  const location = useLocation();

  /*limpia el contenido del search en location, separando sus propiedades*/
  const { q = '' } = queryString.parse( location.search )

  const heroe = getHeroByName({ name: q });

  const { searchText, onInputChange } = useForm({
    searchText: q
  })

  /* Renderizado condicional para el search y el error search */
  const showSearch = (q.length === 0)
  const showError = (q.length > 0) && heroe.length === 0

  const onSearchSubmit = (event) => {
    event.preventDefault();

    //if(searchText.trim() <= 1) return

    //para redigir al usuario a la pagina del heroe que busco con el query
    navigate(`?q=${searchText}`)

  }
  

  return (
    <>
        <h1> Search page </h1>
        <hr />

        <div className='row'>
          <div className='col-5'>
            <h4>Searching</h4>
            <hr />
            <form onSubmit={onSearchSubmit}>
              <input 
                type="text" 
                placeholder='Search a hero'
                className='form-control'
                name='searchText'
                autoComplete='off'
                value={searchText}
                onChange={onInputChange}
              />

              <button className='btn btn-outline-primary mt-1'>
                Search
              </button>
            </form>
          </div>

          <div className='col-7'>
            <h4> Results: </h4>
            <hr />

            <div className='alert alert-primary' style={{display: showSearch? '': 'none' }}>
              Search a hero
            </div>          
        
            <div className='alert alert-danger animate__animated animate__shakeX' style={{display: showError? '' : 'none'}}>
              { q } is not a hero
            </div>            

            {
              heroe.map( heroe => (<HeroCard key={heroe.id} {...heroe}/>) )
            }
            
          </div>
        </div>

    </>
  )
}
