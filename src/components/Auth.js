import React from "react";
import { signInWithGoogle, auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Auth({ setUser }) {
  React.useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsub();
  }, [setUser]);

  return (
    <div className="auth">
      {auth.currentUser ? (
        <button onClick={() => signOut(auth)}>Logout</button>
      ) : (
        <button onClick={signInWithGoogle}>Login with Google</button>
      )}
    </div>
  );
}
