import { useEffect, useState } from 'react'
import CardInfo from '../../Components/CardInfo/CardInfo';
import { useNavigate, useParams } from 'react-router-dom'
import './CharacterDetails.css'

const CharacterDetails = () => {
  const [character, setCharacter] = useState(null);
  const { id } = useParams();
  const characterId = id || 2;
  const navigate = useNavigate();
  const [firstEpisode, setFirstEpisode] = useState(null);
  const [lastEpisode, setLastEpisode] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${characterId}`)
      .then(response => response.json())
      .then(data => {
        setCharacter(data)
        const firstEpisodeUrl = data.episode[0];

        const lastEpisodeUrl = data.episode[data.episode.length - 1];
        fetch(firstEpisodeUrl)
          .then(response => response.json())
          .then(data => setFirstEpisode(data.name));

        fetch(lastEpisodeUrl)
          .then(response => response.json())
          .then(data => setLastEpisode(data.name));
      })
      .catch(error => console.error('Error fetching character details:', error));
  }, [characterId]);

  return (
    <div className="ContainerPages borrar5">
      {character ? (
        <div className='or'>
          <CardInfo name={character.name} image={character.image} gender={character.gender} species={character.species} status={character.status} origin={character.origin} location={character.location} firstEpisode={firstEpisode} lastEpisode={lastEpisode} />
          <button onClick={() => navigate(-1)}>Back</button>
        </div>

      ) : (
        <p>Loading character details...</p>
      )}
    </div>
  )
}

export default CharacterDetails