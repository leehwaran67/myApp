//건강 백과 사전: 건강에 대한 정보들을 재미있게 풀어내는 곳
import Layout from './Layout.jsx'
import doctor from '../assets/doctor.jpg'
import doctorr from '../assets/doctorr.jpg'

function Health() {
  return (
    <Layout>
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{border: '3px solid #0e97f2', 
                  borderRadius: '3px'}}>한국제일병원 의료진</h2>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '50px' }}>
          <img src={doctor} alt="교수" style={{ width: '250px', height: '250px', marginRight: '20px' }} />
          <div>
            <h3 style={{ margin: '0 0 8px' }}>이인덕 교수<span style={{ marginLeft: '10px' }}>[ 순환기 내과 ]</span></h3>
            <p style={{ margin: '4px 0' }}>전문 분야: 고혈압, 고지혈증(고콜레스테롤혈증), 심장질환예방, 심장재활</p>
            <p style={{ margin: '4px 0' }}>학력: 서울대학교 의과대학 졸업</p>
            <p style={{ margin: '4px 0' }}>경력: 한국제일병원 21년</p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={doctorr} alt="교수" style={{ width: '230px', height: '250px', marginRight: '20px' }} />
          <div>
            <h3 style={{ margin: '0 0 8px' }}>심인덕 교수<span style={{ marginLeft: '10px' }}>[ 소화기 내과 ]</span></h3>
            <p style={{ margin: '4px 0' }}>전문 분야: 간암, 간경화, 급성간염, 만성간염, 지방간, 간질환, 간이식</p>
            <p style={{ margin: '4px 0' }}>학력: 연세대학교 의과대학 졸업</p>
            <p style={{ margin: '4px 0' }}>경력: 한국제일병원 7년</p>
          </div>
        </div>

      </div>
    </Layout>
  )
}

export default Health