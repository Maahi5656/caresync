import { auth } from "../auth";
import { headers } from 'next/headers'; // allows us to read incoming http request in header
import { redirect } from 'next/navigation';

export const getSession = async()=>{
    'use server';
    
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    return session;
};

export const getToken = async () => {
  const session = await getSession();

  if (!session || !session.session.token) {
    redirect('/unauthorized');
  }
  return session.session.token;
};

export const requireRole = async(role: string)=>{
    const session = await getSession();

    console.log('session', session?.user.userType);

    if(!session || session.user.userType !== role){
        redirect('/unauthorized')
    }

    return session;
}