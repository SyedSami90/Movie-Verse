import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MoviePage from './components/MoviePage'
import HomePage from './pages/HomePage'
import {ComingSoon,Trending,TopRated, Details} from './loader/Load'
import MovieListPage from './components/MovieListPage'
import MoviePageDetails from './components/MoviePageDetails'
import { GlobalProvider } from './GlobalContext'
import MovieList from './components/MovieList'
import NotFound from './pages/NotFound'
const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage/>, //This component displays the input, the upper headings and the 3 category buttons 
    errorElement: <NotFound/>,
    children: [
      {
        index: true,
        element: <MovieListPage/>, //appends to the HomePage. Displays upcoming movies
        loader: ComingSoon
      },
      
      {
        path: 'search/:movie',
        element: <MovieList/>, //displays the user typed movies
      },
      
      {
        path: 'trending',
        element: <MovieListPage/>,
        loader: Trending
      },
      
      {
        path: 'toprated',
        element: <MovieListPage/>,
        loader: TopRated
      },
      
    ]
    //below displays the details page for the upcoming, searched movie, trending and toprated respectively
  },
  {
    path: ':id',
    element: <MoviePageDetails/>,
    loader: Details
  },
  {
    path: '/search/movie/:id',
    element: <MoviePageDetails/>,
    loader: Details
  },
  {
    path: 'trending/:id',
    element: <MoviePageDetails/>,
    loader: Details
  },
  {
    path: 'toprated/:id',
    element: <MoviePageDetails/>,
    loader: Details
  }

])

export default function App(){
  
  return (<>
    <GlobalProvider>
      <RouterProvider router={router}></RouterProvider>
    </GlobalProvider>
  </>)
}

// Fixes to be made:-
// 2) Display the proper ids




// CSS SEGMENT




