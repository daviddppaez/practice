import './App.css';
import { Header } from './components/Header';
import { OverviewContainer, OverviewTodayContainer } from './components/OverviewContainer';

function App() {
  return (
    <>
      <div className='bg-gray-100 dark:bg-gray-800 min-h-dvh'>
      <Header />
      <OverviewContainer />
      <OverviewTodayContainer />
      </div>
    </>
  )
}

export default App
