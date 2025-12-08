import styled from 'styled-components'
import {useState} from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import MoviePage from './components/MoviePage'
import HomePage from './pages/HomePage'
import {ComingSoon,Trending,TopRated, Details} from './loader/Load'
import MovieListPage from './components/MovieListPage'
import MoviePageDetails from './components/MoviePageDetails'
import { GlobalProvider } from './GlobalContext'
import MovieList from './components/MovieList'
const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage/>, //This component displays the input, the upper headings and the 3 category buttons 
    children: [
      {
        index: true,
        element: <MovieListPage/>, //appends to the HomePage. Displays upcoming movies
        loader: ComingSoon
      },
      {
        path: ':id',
        element: <MoviePageDetails/>,
        loader: Details
      },
      {
        path: ':movie',
        element: <MovieList/>
      },
      {
        path: 'trending',
        element: <MovieListPage/>,
        loader: Trending
      },
      {
        path: 'trending/:id',
        element: <MoviePageDetails/>,
        loader: Details
      },
      {
        path: 'toprated',
        element: <MovieListPage/>,
        loader: TopRated
      },
      {
        path: 'toprated/:id',
        element: <MoviePageDetails/>,
        loader: Details
      }

    ]
  }
  
])

export default function App(){
  
  return (<>
    <GlobalProvider>
      <RouterProvider router={router}></RouterProvider>
    </GlobalProvider>
  </>)
}
// minor updates to add:
// 2) improve the designs of the details page



// CSS SEGMENT




