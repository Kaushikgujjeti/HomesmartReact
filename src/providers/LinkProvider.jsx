import React from 'react'
import { Link } from 'react-router-dom'
import { LinkContext } from '../context/LinksContext.jsx'
import { LoggedLinks, AdminLinks, UserLinks, GuestLinks } from '../RouteInfo.jsx'

const LinkProvider = ({children}) => {

  const getLinkDetails = (role="guest") => {
       switch(role){
          case "guest":
            return GuestLinks;
          case "admin":
            return AdminLinks;
          
            default:
              return UserLinks;
       }

  };


  return (
   <LinkContext.Provider value={{getLinkDetails}}>
            {children}
   </LinkContext.Provider>
  )
}

export default LinkProvider;