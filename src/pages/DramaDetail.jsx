import {useState, useEffect} from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './upcomming.scss'

const DramaDetail = () => {
    const {id}=useParams();
    const apikey=import.meta.env.VITE_API_KEY;
    const [isloading, setIsloading]=useState(true);
    const [m, setM]=useState(null);
    useEffect(()=>{
        axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=${apikey}&language=ko-KR`).then(res => {
            console.log(res.data)
            setM(res.data)
            setIsloading(false)
        })
    },[id])
    return (
        <div className='upCommingDetail'>
            <h2>드라마 디테일</h2>
            {
                isloading ? (<p className='loading'>로딩중입니다.</p>):(
                    <div className="upCommingDetailData">
                        <div className="detailImgBox">
                            <img src={`https://image.tmdb.org/t/p/w500${m.backdrop_path}`} alt={m.title} />
                        </div>
                        <div className="detailTextBox">
                            <div className="textBoxName">{m.name}</div>
                            <div className="textBoxOriginal">{m.original_name}</div>
                            <div className="textBoxTagline">{m.tagline}</div>
                            <div className="textBoxOverview">줄거리 : {m.overview}</div>
                            <div className="textBoxDate">개봉일 : {m.first_air_date}</div>
                            <div className="textBoxDate">시즌 : {m.number_of_seasons}</div>
                            <div className="textBoxDate">에피소드 : {m.number_of_episodes}</div>
                            <div className="textBoxAverage">평점 : ⭐ {m.vote_average}</div>
                            <div className="textBoxCount">좋아요 : 💖 {m.vote_count}</div>
                            <div className="textBoxPopularity">인기도 : {m.popularity}</div>
                            <div className="textBoxStatus">상태 : {m.status}</div>
                            <div className="textBoxProduction">
                                <span>제작사 : </span>
                                <div>
                                    {m.production_companies&& m.production_companies.map((production)=>(
                                        <span key={production.id} className='production'>{production.name}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="textBoxGenres">
                                <span>장르 : </span>
                                <div>
                                    {m.genres&& m.genres.map((genres)=>(
                                        <span key={genres.id} className='genres'>{genres.name}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    );
};

export default DramaDetail;