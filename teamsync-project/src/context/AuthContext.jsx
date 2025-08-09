// import React, { createContext, useContext, useReducer, useEffect } from 'react';

// const AuthContext = createContext();

// const authReducer = (state, action) => {
//   switch (action.type) {
//     case 'LOGIN_START':
//       return { ...state, loading: true, error: null };
//     case 'LOGIN_SUCCESS':
//       return { 
//         ...state, 
//         loading: false, 
//         user: action.payload.user,
//         token: action.payload.token,
//         isAuthenticated: true,
//         error: null 
//       };
//     case 'LOGIN_FAILURE':
//       return { 
//         ...state, 
//         loading: false, 
//         error: action.payload,
//         isAuthenticated: false,
//         user: null,
//         token: null
//       };
//     case 'LOGOUT':
//       return { 
//         ...state, 
//         user: null, 
//         token: null, 
//         isAuthenticated: false,
//         loading: false,
//         error: null 
//       };
//     case 'SET_USER':
//       return { 
//         ...state, 
//         user: action.payload, 
//         token: action.payload.token, 
//         isAuthenticated: true,
//         loading: false 
//       };
//     case 'CLEAR_ERROR':
//       return { ...state, error: null };
//     case 'SET_LOADING':
//       return { ...state, loading: action.payload };
//     default:
//       return state;
//   }
// };

// const initialState = {
//   user: null,
//   token: null,
//   isAuthenticated: false,
//   loading: true, // Start with loading true to check existing session
//   error: null
// };

// export const AuthProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(authReducer, initialState);

//   useEffect(() => {
//     // Check if user is already logged in
//     const checkExistingAuth = () => {
//       const token = localStorage.getItem('token');
//       const userStr = localStorage.getItem('user');
      
//       if (token && userStr) {
//         try {
//           const user = JSON.parse(userStr);
//           dispatch({ 
//             type: 'SET_USER', 
//             payload: user ,token
//           });
//         } catch (error) {
//           console.error('Error parsing stored user data:', error);
//           localStorage.removeItem('token');
//           localStorage.removeItem('user');
//         }
//       }
      
//       dispatch({ type: 'SET_LOADING', payload: false });
//     };

//     checkExistingAuth();
//   }, []);

//   const login = async (credentials) => {
//     dispatch({ type: 'LOGIN_START' });
    
//     try {
//       // Simulate API call
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       // Mock successful login - replace with actual API call
//       if (credentials.email === 'demo@teamsync.com' && credentials.password === 'demo123') {
//         const mockUser = {
//           id: '1',
//           email: credentials.email,
//           firstName: 'Demo',
//           lastName: 'User',
//           role: 'Admin'
//         };
        
//         const mockToken = 'mock-jwt-token-' + Date.now();
        
//         // Store in localStorage
//         localStorage.setItem('token', mockToken);
//         localStorage.setItem('user', JSON.stringify(mockUser));
        
//         dispatch({ 
//           type: 'LOGIN_SUCCESS', 
//           payload: { 
//             user: mockUser, 
//             token: mockToken 
//           } 
//         });
        
//         return { user: mockUser, token: mockToken };
//       } else {
//         throw new Error('Invalid email or password');
//       }
//     } catch (error) {
//       dispatch({ 
//         type: 'LOGIN_FAILURE', 
//         payload: error.message || 'Login failed' 
//       });
//       throw error;
//     }
//   };

//   const logout = async () => {
//     // Clear localStorage
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
    
//     // Update state
//     dispatch({ type: 'LOGOUT' });
//   };

//   const clearError = () => {
//     dispatch({ type: 'CLEAR_ERROR' });
//   };

//   const value = {
//     ...state,
//     login,
//     logout,
//     clearError
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  error: null
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        error: null
      };

    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        user: null,
        token: null,
        isAuthenticated: false,
        error: action.payload
      };

    case 'SET_USER':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false
      };

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null
      };

    case 'CLEAR_ERROR':
      return { ...state, error: null };

    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const checkExistingAuth = () => {
      const token = localStorage.getItem('token');
      const userStr = localStorage.getItem('user');

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          dispatch({
            type: 'SET_USER',
            payload: { user, token }   // ✅ Now includes token
          });
        } catch (error) {
          console.error('Error parsing stored user:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }

      dispatch({ type: 'SET_LOADING', payload: false });
    };

    checkExistingAuth();
  }, []);

  const login = async ({ email, password, rememberMe }) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay

      if (email === 'demo@teamsync.com' && password === 'demo123') {
        const mockUser = {
          id: '1',
          email,
          firstName: 'Demo',
          lastName: 'User',
          role: 'Admin'
        };

        const mockToken = 'mock-jwt-token-' + Date.now();

        localStorage.setItem('token', mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));

        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user: mockUser, token: mockToken }
        });

        return { user: mockUser, token: mockToken };
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      dispatch({
        type: 'LOGIN_FAILURE',
        payload: error.message || 'Login failed'
      });
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    login,
    logout,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
