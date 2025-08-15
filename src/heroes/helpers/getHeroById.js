import { heroes } from "../data/heroes"

export const getHeroByID = (id) => {
    return heroes.find( heroes => heroes.id === id );
}