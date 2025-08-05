// Hello this is rohit
import { Provider } from 'react-redux';
import { store } from './store/store';
import Marketplace from './Marketplace';

function App() {
  return (
    <Provider store={store}>
      <div
        style={{
          height: '100vh',
          width:"100%",
          display: 'flex',
          flexDirection:"column",
          alignItems: 'center',
          background: '#fafbfc',
        }}
      >
        <Marketplace />
      </div>  
    </Provider>
  );
}

export default App;