import {useEffect, useState} from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './comedy.scss'

const Comedy = () => {
    const apikey=import.meta.env.VITE_API_KEY;
    const [comedy, setComedy]= useState([])
    const [isLoading, setIsLoading]=useState(true);


    useEffect(()=>{
        axios.get(
            `https://api.themoviedb.org/3/discover/tv?api_key=${apikey}&with_genres=35&language=ko-KR`
            )
            .then(res => {
                console.log(res.data.results);
                setComedy(res.data.results)
                setIsLoading(false)
            })
            .catch(err => {
                console.error(err);
                setIsLoading(false)
            });
        }, []);

    return (
        <div className='comedy'>
            <h2>코미디</h2>
            {
                isLoading ? (
                    <p className='loading'>로딩중</p>
                ) : (
                    <div className="comedyList">
                        {comedy.map((comedyItem)=>(
                            <div className='comedyimgWrap' key={comedyItem.id}>
                                <Link to={`/comedy/${comedyItem.id}`}>
                                    <img src={`https://image.tmdb.org/t/p/w185${comedyItem.poster_path}`} alt={comedyItem.original_name} />
                                    <span className="comedyTitle">{comedyItem.name}</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                )
            }
        </div>
    );
};

export default Comedy;