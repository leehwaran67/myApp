//진료: 첫 방문or방문자, 먹던 약 있는지, 질병 있는지, 어디 아픈지
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useHospital } from './context/Context.jsx'
import account from '../assets/account.png'

  export default function Reservation() {
    const navigate = useNavigate()
    const { addWaiting } = useHospital()

    const [name, setName] = useState('')
    const [id, setId] = useState('')
    const [pw, setPw] = useState('')
    const [gender, setGender] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [birth, setBirth] = useState('')

    const handleChangeName = (event) => {
      setName(event.target.value)
    };
    const handleChangeId = (event) => {
      setId(event.target.value)
    };
    const handleChangePw = (event) => {
      setPw(event.target.value)
    };
    const handleChangeGender = (event) => {
      setGender(event.target.value)
    };
    const handleChangePhone = (event) => {
      setPhone(event.target.value)
    };
    const handleChangeEmail = (event) => {
      setEmail(event.target.value)
    };
    const handleChangeBirth = (event) => {
      setBirth(event.target.value)
    };

    const handleSubmit = (event) => {
      event.preventDefault();
      
      if (!name || !id || !pw || !phone || !email || !gender || !birth) {
        alert('모든 항목을 입력해주세요.');
        return;
      }

      // 기존 가입 전체 회원 리스트 (없으면 빈 배열)
      const currentUsers = JSON.parse(localStorage.getItem('users') || '[]');

      // 새로운 회원의 전체 정보를 객체로 
      const newPatient = { name, id, pw, phone, email, gender, birth };

      // 기존 리스트에 새 회원을 추가, 'users'라는 키로 저장
      currentUsers.push(newPatient);
      localStorage.setItem('users', JSON.stringify(currentUsers));

      // 현재 로그인 처리용 단일 'user' 데이터도 함께 저장
      localStorage.setItem('user', JSON.stringify({ id, pw }));

      addWaiting(newPatient);
      alert(`${name}님 회원가입이 완료되었습니다.`);
      navigate('/Login', { replace: true });
    };

    return (
      <main style={{height: 'calc(100vh - 10px)', textAlign: 'center'}}>
      <form onSubmit={handleSubmit}>
        <h1>회원가입</h1>

        <div style={{marginTop:'20px' ,marginBottom: '10px'}}>
              <img src={account} alt="회원가입" 
                style={{ height: '100px' }} />
              </div>

        <div style={{textAlign: 'center', marginBottom: '10px',
                    fontSize:'1.3rem'}}> 
          <label>
            <span style={{marginRight: '20px'}}>이름</span><input type="text" value={name} 
            placeholder="이름을 입력해주세요."
            onChange={handleChangeName}
            style={{marginTop: '10px',
                    marginBottom: '10px', 
                    border: 'none',
                    borderBottom: '1px solid gray',
                    outline: 'none',
                    width: '240px',
                    fontSize: '1rem'}}/>
          </label>

          <br />

          <label>
            <span style={{marginRight: '20px'}}>아이디</span><input type="id"
                  value={id} 
                  placeholder="아이디를 입력해주세요."
                  onChange={handleChangeId}
                  style={{marginTop: '10px',
                    marginBottom: '10px', 
                    border: 'none',
                    borderBottom: '1px solid gray',
                    outline: 'none',
                    width: '240px',
                    fontSize: '1rem'}}/>
          </label> 

          <br />

          <label>
            <span style={{marginRight: '20px'}}>비밀번호</span><input type="password"
                  value={pw} 
                  placeholder="영어, 숫자, 특수문자를 포함해주세요."
                  onChange={(e)=>setPw(e.target.value)}
                  style={{marginTop: '10px', 
                    marginBottom: '10px',
                    border: 'none',
                    borderBottom: '1px solid gray',
                    outline: 'none',
                    width: '240px',
                    fontSize: '1rem'}}/>
          </label> 

          <br />

          <label>
            <span style={{marginRight: '20px'}}>전화번호</span><input type="tel" value={phone} 
            placeholder="번호를 입력해주세요." 
            onChange={handleChangePhone}
            style={{
              width: '200px',
              height: '30px',
              fontSize: '1rem'
            }}/>

          <div style={{fontSize: '0.7rem'}}>※'-'기호 없이 번호만 입력해주세요.</div>
          </label>

          <br />

          <label>
            <span style={{marginRight: '20px'}}>이메일</span><input type="email" value={email} 
            onChange={handleChangeEmail}
            placeholder="qwerty@naver.com"
            style={{marginTop: '5px', 
                    marginBottom: '10px',
                    border: 'none',
                    borderBottom: '1px solid gray',
                    outline: 'none',
                    width: '240px',
                    fontSize: '1rem'}}/>
          </label>  

          <br />      
          
          <label>
            <span style={{marginRight: '20px'}}>성별</span><select value={gender} 
            onChange={handleChangeGender}
            style={{marginBottom: '10px',
              width: '200px',
              height: '30px'
            }}>
              <option value="">선택해 주세요.</option>
              <option value="남자">남자</option>
              <option value="여자">여자</option>
            </select>  
          </label> 

          <br /> 

          <label>
            <span style={{marginRight: '20px'}}>날짜</span><input type="date" value={birth} 
            onChange={(e)=>setBirth(e.target.value)}
            style={{marginBottom: '10px',
              width: '200px',
              height: '30px'
            }}/>
          </label>

          <br />
        </div>

        <div style={{ marginTop: "10px", marginBottom: "50px" }}>
          <button type="button" style={{ marginLeft:"10px" }} onClick={()=>navigate(-1)}>이전 화면</button>
          <button type="submit" style={{ marginLeft:"10px" }}>회원가입</button>
        </div>      
      </form>
      </main>
    )
 }