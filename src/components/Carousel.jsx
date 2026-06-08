import { useState, useEffect } from 'react'

import q from '../assets/q.jpg'
import w from '../assets/w.jpg'
import e from '../assets/e.jpg'
import r from '../assets/r.jpg'
import left from '../assets/left.png'
import right from '../assets/right.png'


function Carousel() {
    const [current, setCurrent] = useState(0)
    const images = [q, w, e, r]

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [])

    const leftslide = () => {
        setCurrent((prev) => (prev - 1 + images.length) % images.length)
    }  

    const rightslide = () => {
        setCurrent((prev) => (prev + 1) % images.length)  
    }

    return (
        <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
            <img src={images[current]}
                style={{ width: '100%', height: '300px', objectFit: 'cover' }}
            />

            {/* 왼쪽 버튼 */}
            <button onClick={leftslide} style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(64, 64, 64, 0.4)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer'
            }}>
                <img src={left} style={{ height: '20px' }} />
            </button>

            {/* 오른쪽 버튼 */}
            <button onClick={rightslide} style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(64, 64, 64, 0.4)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer'
            }}>
                <img src={right} style={{ height: '20px' }} />
            </button>
        </div>
    )
}

export default Carousel