//로그인 화면: 이름, 전화번호 로 로그인(회원가입 후 보여지는 화면)
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useHospital } from './context/Context.jsx'
import account from '../assets/account.png'
import logo from '../assets/logo.png'

  function Login() {
    const navigate = useNavigate()
    const { login } = useHospital()
    const [id, setId] = useState('')
    const [pw, setPw] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault() //새로고침 방지

        if (!id || !pw) {
            alert('모든 항목을 입력해주세요.')
            return
        }
        const saved = JSON.parse(localStorage.getItem('user'))
        if (saved && saved.id === id && saved.pw === pw) {
          login()
          alert(`${id}님 로그인 완료되었습니다.`)
          navigate('/Waiting', { replace: true }) 
          //replace: true >>> 이동기록대체, 뒤로가기 불가능
        } else {
            alert('아이디 또는 비밀번호가 일치하지 않습니다.')
        }
      }

    return (
      
        <form onSubmit={handleSubmit} style={{textAlign: 'center'}}>

              <div style={{marginTop:'50px' ,marginBottom: '10px'}}>
              <img src={account} alt="로그인" 
                style={{ height: '100px' }} />
              </div>

              <div style={{border: '3px solid #0e97f2', 
                borderRadius: '10px',
                padding: '10px',
                margin: '0 auto',
                width: '250px',
                height: '130px',
                boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)'}}>

                <div style={{textAlign: 'left', marginBottom: '10px'}}> 
                  <label>
                      아이디 <br /> <input type="text" value={id}
                          onChange={(e) => setId(e.target.value)}
                          placeholder='아이디를 입력해주세요.'
                          style={{marginTop: '10px', 
                            border: 'none',
                            borderBottom: '1px solid gray',
                            outline: 'none',
                            width: '240px'}} />
                  </label>
                </div>   

                <div style={{textAlign: 'left'}}>   
                  <label>
                      비밀번호 <br /> <input type="text" value={pw}
                          onChange={(e) => setPw(e.target.value)}
                          placeholder='비밀번호를 입력해주세요.'
                          style={{marginTop: '10px',
                            border: 'none',
                            borderBottom: '1px solid gray',
                            outline: 'none',
                            width: '240px'}} />
                  </label>
                </div>

              </div>

              <br />

              <div style={{ marginBottom: "15px" }}>
                <button type="submit" style={{ marginLeft:"10px",
                  backgroundColor: '#0e97f2', 
                  color: 'white', 
                  border: '1px solid #0e97f2', 
                  borderRadius: '5px',
                  width: '270px',
                  height: '40px',
                  margin: '0 auto',
                  boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)'
                 }}>로그인</button>
              </div> 

              <Link to="/Reservation" style={{textDecoration: 'none', marginRight: '10px'}} 
              >회원가입</Link>

              <span>|</span>

              <Link to="/Home" style={{textDecoration: 'none', marginRight: '10px', marginLeft: '10px'}} 
              >아이디 찾기</Link>

              <span>|</span>

              <Link to="/Home" style={{textDecoration: 'none', marginLeft: '10px'}} 
              >비밀번호 찾기</Link>

              <img src={logo} alt="병원 로고" style={{ height: '70px',
                position: 'fixed',
                bottom: '50px',
                left: '41%',
                transform: 'translateX(-41%)'
               }} /> 
              <span />
              <h3 style={{ height: '70px',
                position: 'fixed',
                bottom: '10px',
                left: '50%',
                transform: 'translateX(-50%)'
               }} >한국제일병원</h3>

          </form>
        
      )  
 }

 export default Login