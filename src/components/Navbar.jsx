//네비게이션 바: 병원의 화면들을 이동할 수 있는 URL 클릭
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useHospital } from './context/Context.jsx'
//Link는 BrowserRouter안에서만 사용 가능!

function Navbar() {
  const [hover, setHover] = useState(null)
  //현재 hover된 링크 추적
  const { isLoggedIn, logout } = useHospital()
  const navigate = useNavigate()
  const userName = JSON.parse(localStorage.getItem('user'))?.id

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const linkStyle = (id) => (
    {color: hover === id ? 'skyblue' : 'black',
      textDecoration: hover === id ? 'underline' : 'none',
      marginRight: '30px',
      fontSize: '1rem'}
  )
  const linkStylee = (id) => (
    {color: hover === id ? 'skyblue' : 'black',
      textDecoration: hover === id ? 'underline' : 'none',
      fontSize: '1rem'}
  )
  const logoStyle = (id) => (
    {color: 'black', 
      textDecoration: hover === id ? 'underline' : 'none',
      marginRight: '100px',
      fontSize: '1.4rem'}
  )

  return (
      <nav>
          {/*중괄호 두 개 필요 주의!!, 바깥: JSX표현식, 안쪽: 객체*/}
          <Link to="/" style={ logoStyle('Home') }
            onMouseEnter={() => setHover('Home')}
            onMouseLeave={() => setHover(null)}>KAH🏥  한국제일병원</Link>

          <Link to="/Member" style={ linkStyle('Member1') }
            onMouseEnter={() => setHover('Member1')}
            onMouseLeave={() => setHover(null)}>진료 예약</Link>

          <Link to="/Member" style={ linkStyle('Member2') }
            onMouseEnter={() => setHover('Member2')}
            onMouseLeave={() => setHover(null)}>진료 차트</Link>

          <Link to="/Health" style={ linkStyle('Health') }
            onMouseEnter={() => setHover('Health')}
            onMouseLeave={() => setHover(null)}>건강 사전</Link>

          <Link to="/Waiting" style={ linkStyle('Waiting') }
            onMouseEnter={() => setHover('Waiting')}
            onMouseLeave={() => setHover(null)}>병원 정보</Link>

          {/* 이 부분만 로그인 상태에 따라 경로가 바뀌도록 수정되었습니다 */}
          <Link to={isLoggedIn ? "/Patient" : "/Member"} style={ linkStyle('Patient') }
            onMouseEnter={() => setHover('Patient')}
            onMouseLeave={() => setHover(null)}>회원 정보</Link>



            <div style={{ margin: '10px' }}>
        {isLoggedIn ? (
          <>
            <span style={{ marginLeft: '720px', marginRight: '12px', fontSize: '0.9rem' }}>
              👤 {userName}님
            </span>
            <button onClick={handleLogout} style={{
              ...linkStylee('logout'),
              border: '1px solid #ababab',
              paddingLeft: '12px', paddingRight: '12px',
              borderRadius: '10px', backgroundColor: 'white',
              cursor: 'pointer'
            }}>로그아웃</button>
          </>
        ) : (
          <>


          <Link to="/Login" style={{ ...linkStylee('Login'), marginLeft: '720px', 
            border: '1px solid #ababab', paddingLeft: '12px', paddingRight: '12px',
            borderRadius: '10px', backgroundColor: 'white'}}
            onMouseEnter={() => setHover('Login')}
            onMouseLeave={() => setHover(null)}>로그인</Link>

          <Link to="/Reservation" style={{ ...linkStylee('Reservation'), marginLeft: '10px',
            border: '1px solid #ababab', paddingLeft: '10px', paddingRight: '10px',
            borderRadius: '10px', backgroundColor: 'white' }}
            onMouseEnter={() => setHover('Reservation')}
            onMouseLeave={() => setHover(null)}>회원가입</Link>
           </>
        )}  
          </div>
      </nav>
        //div는 블록 단위라 자동줄바꿈 주의
  )
}

export default Navbar