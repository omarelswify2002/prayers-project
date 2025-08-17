import './App.css'
import Container from '@mui/material/Container';
import MainComponents from './Components/MainComponents';

function App() {
  return (
    <>
      <div style={{
        display:'flex',
        justifyContent:'center',
        width:'100vw',
      }}>
        <Container maxWidth='xl'>
          <MainComponents />
        </Container>
      </div>
    </>
  )
}

export default App
