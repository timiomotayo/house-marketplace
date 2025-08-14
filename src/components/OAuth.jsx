import { useNavigate, useLocation } from "react-router-dom"
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider
} from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.config'
import googleIcon from "../assets/svg/googleIcon.svg"
import githubIcon from "../assets/svg/githubIcon.svg"
import { toast } from 'react-toastify'

function OAuth() {
  const location = useLocation();
  const navigate = useNavigate()

  const signInWithProvider = async (provider, errorMessage) => {
    try {
      const auth = getAuth()
      const result = await signInWithPopup(auth, provider)
      const user = result.user

      const userRef = doc(db, 'users', user.uid)
      const userSnap = await getDoc(userRef)

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          name: user.displayName || user.email,
          email: user.email,
          timestamp: serverTimestamp(),
        })
      }

      navigate('/')
      toast.success('Welcome to HMP')
    } catch (error) {
      toast.error(errorMessage)
    }
  }

  return (
    <div className='socialLogin'>
      <p>Sign {location.pathname === '/sign-up' ? 'up' : 'in'} with</p>
      
      <button className='socialIconDiv' onClick={() => signInWithProvider(new GoogleAuthProvider(), 'Google login failed')}>
        <img className='socialIconImg' src={googleIcon} alt='Google' />
      </button>

      <button className='socialIconDiv' onClick={() => signInWithProvider(new GithubAuthProvider(), 'GitHub login failed')}>
        <img className='socialIconImg' src={githubIcon} alt='GitHub' />
      </button>
    </div>
  )
}

export default OAuth
