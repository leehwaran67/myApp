//환자 회원 유형: 새로운 회원(회원가입 화면으로), 기존 회원(로그인 화면으로)
import { useNavigate } from 'react-router-dom' 
import Layout from './Layout.jsx'
import user from '../assets/user.png'

  function Member() {
    const navigate = useNavigate() //Hook, 최상단에 선언
    return (
        <Layout>
            <div style={{textAlign: 'center'}}>

                <div style={{marginTop:'50px' ,marginBottom: '10px'}}>
                    <img src={user} alt="회원유형" 
                        style={{ height: '200px', width: '200px' }} />
                </div>


                <p>환자분의 유형을 선택해주세요.</p>

                <button onClick={() => navigate('/Reservation')} style={{ 
                    backgroundColor: '#0e97f2', 
                    color: 'white', 
                    border: '3px solid #0e97f2', 
                    borderRadius: '5px',
                    width: '270px',
                    height: '40px',
                    margin: '0 auto',
                    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)'
                 }}>새로운 회원</button>

                 <span style={{ padding: '15px' }}/>

                <button onClick={() => navigate('/Login')} style={{
                    backgroundColor: '#0e97f2', 
                    color: 'white', 
                    border: '3px solid #0e97f2', 
                    borderRadius: '5px',
                    width: '270px',
                    height: '40px',
                    margin: '0 auto',
                    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2)'
                 }}>기존 회원</button>

              </div> 
        </Layout>
    )
 }

 
export default Member
