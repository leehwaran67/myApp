import { createContext, useState, useContext } from 'react'

const Context = createContext(null)

export function Provider({ children }) {
    //Provider: 전체 앱에 데이터 공급 가능, 컨테이너 형식
    const [waitingList, setWaitingList] = useState([])
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem('isLogin') === 'true'
      )

    const addWaiting = (patient) => {
        setWaitingList((prev) => [...prev, patient])
        //스프레드 연산자 사용, 기존 목록 복사 후 새로운 환자 추가
        //같은 배열 재사용 하면 react는 변경을 감지하지 못함.
    }

    const login = () => {
    localStorage.setItem('isLogin', 'true')
    setIsLoggedIn(true)
    }
    const logout = () => {
    localStorage.removeItem('isLogin')
    localStorage.removeItem('userName')
    setIsLoggedIn(false)
    }

    return (
        <Context.Provider value={{waitingList, addWaiting,
            isLoggedIn, login, logout 
        }}>
            {children}
        </Context.Provider>
    )
}

export function useHospital() {
    return useContext(Context)
}