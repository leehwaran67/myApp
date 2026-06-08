//건강 백과 사전: 건강에 대한 정보들을 재미있게 풀어내는 곳
import Layout from './Layout.jsx'

function Road() {
  return (
    <Layout>
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <h3>오시는 길</h3>

        <iframe
          src="https://map.naver.com/p/directions/-/-/-/transit?c=15,0,0,0,dh&destination=삼성서울병원"
          width="100%"
          height="500px"
          style={{ border: 'none', borderRadius: '10px' }}
          title="네이버 지도"
        />
      </div>
    </Layout>
  )
}

export default Road