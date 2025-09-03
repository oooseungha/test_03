import React from 'react'
import { Outlet } from 'react-router-dom'

export default function About() {
  return (
    <div>
      <h1>About Page</h1>
      <Outlet></Outlet>
      {/* Outlet이라는 라우팅 기법, 만들어놓은 컴포넌트가 아래로 끼어들게 하고 싶을 때 Outlet 사용 */}
    </div>
  )
}
