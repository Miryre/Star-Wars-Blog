import React, { createContext, useContext, useState, useEffect } from 'react';

const RouterContext = createContext();

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a Router');
  }
  return context;
};

export const Router = ({children}) => {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/';
      setCurrentPath('#/');
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
    setCurrentPath(path);
  };

  const value = { currentPath, navigate };

  return (
    <RouterContext.Provider value={value}>
      {children}
    </RouterContext.Provider>
  );
};

export const Route = ({ path, component: Component, exact = false }) => {
  const { currentPath } = useRouter();
  const isMatch = exact ? currentPath === path : currentPath.startsWith(path);
  return isMatch ? <Component /> : null;
};