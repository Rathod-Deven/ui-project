import React from 'react'
import Section1 from './componets/Section1/Section1'
import Section2 from './componets/Section2/Section2'
import Page1Content from './componets/Section1/Page1Content'

const App = () => {

  const users = [
    {
      img:'https://plus.unsplash.com/premium_photo-1683133457579-baf5689d4d73?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Satisfied',
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661660092463-d2aff6452af5?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underserved',
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underbanked',
    }
  ]

  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App
