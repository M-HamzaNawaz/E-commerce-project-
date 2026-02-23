import { useContext } from 'react';
import { AuthContext } from '../context/AuthProvider';

const UseAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default UseAuth;
