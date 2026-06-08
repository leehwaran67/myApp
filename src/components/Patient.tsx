import React from 'react'
import Layout from './Layout.jsx'

const Patient: React.FC = () => {
  const loggedInUser = JSON.parse(localStorage.getItem('user') || '{}')
  const currentId = loggedInUser.id

  const allUsers = JSON.parse(localStorage.getItem('users') || '[]')

  const user = allUsers.find((u: any) => u.id === currentId) || {}

  const name = user.name || currentId || '정보 없음'
  const gender = user.gender || '정보 없음'
  const phone = user.phone || '정보 없음'
  const email = user.email || '정보 없음'
  const birth = user.birth || '정보 없음'

  return (
    <Layout>
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ color: '#0e97f2' }}>{name} 님의 회원 정보</h2>
        
        <p>성별: {gender}</p>
        <p>전화: {phone}</p>
        <p>이메일: {email}</p>
        <p>생년월일: {birth}</p>
      </div>
    </Layout>
  )
}

export default Patient