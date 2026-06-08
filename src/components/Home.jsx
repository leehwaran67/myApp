//메인 화면: 병원 진료 접수 / 병원 대기 등록 / 병원 정보
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Layout from './Layout.jsx'
import Carousel from './Carousel.jsx'
import chemotherapy from '../assets/receptionist.png'
import medicalteam from '../assets/medicalteam.png'
import receptionist from '../assets/receptionist.png'
import organic from '../assets/organic.png'
import pin from '../assets/pin.png'

function Home() {
    const [hover, setHover] = useState(null)

    const linkStyle = (id) => (
    {color: hover === id ? 'skyblue' : 'black',
      textDecoration: hover === id ? 'underline' : 'none',
      marginRight: '30px',
      fontSize: '1rem'}
    )

    return (
        <nav>
            <Layout>
                <Carousel />

                <div style={{ 
                    border: '1.5px solid #b4b4b4', 
                    width: '550px',
                    height: '130px',
                    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)',
                    margin: '50px auto 0',
                    display: 'flex',          //4개 가로 나란히
                    justifyContent: 'space-around',  //균등 배치
                    alignItems: 'center',
                    position: 'relative',
                    paddingLeft: '20px'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Link to="/Member" style={{...linkStyle('Member'), display: 'flex', flexDirection: 'column', alignItems: 'center'}}
                            onMouseEnter={() => setHover('Member')}
                            onMouseLeave={() => setHover(null)}>
                                <img src={receptionist} alt="진료조회" style={{ height: '70px', marginBottom: '8px'}} />
                                진료 조회
                        </Link>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Link to="/Road" style={{...linkStyle('Road'), display: 'flex', flexDirection: 'column', alignItems: 'center'}}
                            onMouseEnter={() => setHover('Road')}
                            onMouseLeave={() => setHover(null)}>
                                <img src={pin} alt="오시는길" style={{ height: '70px', marginBottom: '8px'}} />
                                오시는 길
                        </Link>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Link to="/Health" style={{...linkStyle('Health2'), display: 'flex', flexDirection: 'column', alignItems: 'center'}}
                            onMouseEnter={() => setHover('Health2')}
                            onMouseLeave={() => setHover(null)}>
                                <img src={organic} alt="건강백과" style={{ height: '70px', marginBottom: '8px'}} />
                                건강백과사전
                        </Link>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Link to="/Doctor" style={{...linkStyle('Doctor'), display: 'flex', flexDirection: 'column', alignItems: 'center'}}
                            onMouseEnter={() => setHover('Doctor')}
                            onMouseLeave={() => setHover(null)}>
                                <img src={medicalteam} alt="의료진정보" style={{ height: '70px', marginBottom: '8px'}} />
                                의료진 정보
                        </Link>
                    </div>
                </div>

            </Layout>
        </nav>
    )
 }
 
export default Home