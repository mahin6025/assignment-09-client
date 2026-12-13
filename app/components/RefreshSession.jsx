"use client"

import React, {useEffect} from 'react';
import { authClient } from '../lib/auth-client';


const RefreshSession = () => {

    const {refetch, data, isPending}= authClient.useSession()
    useEffect(()=>{
    const refresh = async() => {
      await authClient.getSession({
         query:{
    disableCookieCache:true
  }
      })  
   await refetch()
    }
    refresh()
    },[refetch])
    return null
        
    
};

export default RefreshSession;