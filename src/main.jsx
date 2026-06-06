import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { Provider } from 'react-redux'
import { persistor, store } from './store/store.js'
import { WindowProvider } from './context/WidthContext.jsx'
import { PersistGate } from 'redux-persist/integration/react'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}> {/* الـ Redux هو الأب الأكبر */}
        <PersistGate loading={null} persistor={persistor}>
          <WindowProvider>
              <App /> {/* دلوقتي App تقدر تشوف كل اللي فوقها */}
          </WindowProvider>
      </PersistGate>
    </Provider>
    </BrowserRouter>
  </StrictMode>,
)
