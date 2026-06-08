import Layout from './Layout.jsx'
import load from '../assets/load.png'

function Waiting() {
  return (
    <Layout>
      <div style={{ textAlign: 'center', padding: '20px', marginTop: '50px' }}>
        <img
          src={load}
          alt="페이지점검"
          style={{ width: '50px', height: '50px' }}
        />
        <h2>페이지 준비중입니다...</h2>
      </div>
    </Layout>
  )
}

export default Waiting