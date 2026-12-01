import React, { useState, useEffect } from 'react';
import AppRoutes from './app_routes';
import AuthRoutes from './auth_routes';

const Routes: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // const unsubscribe = onAuthStateChanged(auth, async (authenticatedUser) => {
    //   if (authenticatedUser) {
    //     const userDoc = await getDoc(doc(db, "users", authenticatedUser.uid));
    //     setUser({ ...authenticatedUser, ...userDoc.data() });
    //   } else {
    //     setUser(null);
    //   }
    //   setLoading(false);
    // });
    // return unsubscribe;
  }, []);

  if (loading) return null;

  // return user ? <AppRoutes /> : <AuthRoutes />;
  return <AppRoutes />;
}

export default Routes;