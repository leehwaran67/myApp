// components/Layout.jsx
import { useState } from 'react'
import Navbar from './Navbar.jsx'
import logo from '../assets/logo.png'
import instargram from '../assets/instagram.png'
import youtube from '../assets/youtube.png'
import redcross from '../assets/redcross.png'
import care from '../assets/care.png'

function Layout({ children }) {
    const [fontSize, setFontSize] = useState(16)

    return (
        <div>
            {/* html Top */}
            <header style={{
                position: 'fixed',
                top: '0',
                left: '0',
                width: '100%',
                backgroundColor: '#c5c5c5',
                zIndex: '1000',
                textAlign: 'center'
            }}>
                <div style={{ marginLeft: '800px' }}> 
                <button onClick={() => setFontSize(fontSize + 2)}
                        style={{marginRight: '10px'}}>
                    🔍
                </button>
                <button onClick={() => setFontSize(16)}>
                    원래대로
                </button>
                </div>
            <Navbar />
                {/*ㄴ>모든 화면에서 자동으로 적용되어 중복 코드 사라짐*/}
            </header>

            {/* 본문 — header/footer 높이만큼 여백 필요 */}

                <main style={{ 
                    backgroundColor: '#ffffff',
                    marginTop: '100px',
                    marginBottom: '120px',
                    overflowY: 'auto',
                    height: 'calc(100vh - 10px)',
                    fontSize: `${fontSize}px`}}>
                    {/*리액트는 ``(백틱)사용!*/}
                    {children}
                </main> 

                                    
            {/* html Bottom */}
            <footer style={{
                fontSize:'0.7rem',
                position: 'fixed',
                bottom: '0',
                left: '0',
                width: '100%',
                height: '20%',
                color: 'white',
                backgroundColor: 'gray',
                textAlign: 'center'
            }}>
                <p style={{ margin: '10px 0' }}>서울특별시 노원구 초안산로 12 (01878)</p>
                <div style={{ position: 'relative', textAlign: 'center', padding: '0 20px' }}>
                    <span>대표 전화 ☏ 02-950-7000</span>
                    <img src={instargram} alt="인스타그램" style={{ 
                        height: '30px',
                        position: 'absolute',
                        right: '200px',
                        top: '50%',
                        transform: 'translateY(-50%)'}} />
                    <img src={youtube} alt="유튜브" style={{ 
                        height: '30px',
                        position: 'absolute',
                        right: '150px',
                        top: '80%',
                        transform: 'translateY(-50%)'}} />
                    <img src={redcross} alt="대한적십자사" style={{ 
                        height: '70px',
                        position: 'absolute',
                        left: '140px',
                        top: '80%',
                        transform: 'translateY(-50%)'}} />
                    <img src={care} alt="보건복지부 상" style={{ 
                        height: '70px',
                        position: 'absolute',
                        left: '60px',
                        top: '80%',
                        transform: 'translateY(-50%)'}} />
                     
                </div>
                <p style={{ margin: '2px 0' }}>사업자 등록 번호 : 123-45-67890 이화란</p>
                <p style={{ margin: '2px 0' }}>COPYRIGHT© 2026 한국제일병원. All rights reserved.</p>
                <img src={logo} alt="병원 로고" style={{ height: '40px' }} />
            </footer>
        </div>
    )
}

export default Layout